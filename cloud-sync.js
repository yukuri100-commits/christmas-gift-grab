(() => {
  'use strict';

  const config = window.XMAS_CLOUD_CONFIG || {};
  const enabled = Boolean(config.databaseURL && config.apiKey && config.projectId);
  const sdk = 'https://www.gstatic.com/firebasejs/13.4.0';
  let connection;

  function connect(role) {
    if (!enabled) return Promise.resolve(null);
    connection ??= Promise.all([
      import(`${sdk}/firebase-app.js`),
      import(`${sdk}/firebase-auth.js`),
      import(`${sdk}/firebase-database.js`)
    ]).then(async ([appSdk, authSdk, dataSdk]) => {
      const app = appSdk.initializeApp(config, role);
      const auth = authSdk.getAuth(app);
      await authSdk.setPersistence(auth, authSdk.browserSessionPersistence);
      await auth.authStateReady();
      return { auth, authSdk, dataSdk, db: dataSdk.getDatabase(app) };
    }).catch((error) => {
      connection = undefined;
      throw error;
    });
    return connection;
  }

  function forRole(role) {
    async function validateRole(client) {
      if (!client?.auth.currentUser) return false;
      const { auth, dataSdk, db } = client;
      const snapshot = await dataSdk.get(dataSdk.ref(db, `roles/${auth.currentUser.uid}`));
      if (snapshot.val() === role) return true;
      await client.authSdk.signOut(auth);
      return false;
    }

    async function data() {
      const client = await connect(role);
      if (!client?.auth.currentUser) throw new Error('需要登入');
      return client;
    }

    return {
      get enabled() { return enabled; },
      async restore() { return validateRole(await connect(role)); },
      async signIn(email, password) {
        const client = await connect(role);
        await client.authSdk.signInWithEmailAndPassword(client.auth, email, password);
        try {
          if (await validateRole(client)) return;
          throw new Error('此帳號沒有這個頁面的使用權限。');
        } catch (error) {
          await client.authSdk.signOut(client.auth);
          throw error;
        }
      },
      async signOut() {
        const client = await connect(role);
        await client.authSdk.signOut(client.auth);
      },
      async read(path) {
        const { dataSdk, db } = await data();
        return (await dataSdk.get(dataSdk.ref(db, path))).val();
      },
      async watch(path, onData, onError) {
        const { dataSdk, db } = await data();
        return dataSdk.onValue(dataSdk.ref(db, path), (snapshot) => onData(snapshot.val()), onError);
      },
      async write(path, value) {
        const { dataSdk, db } = await data();
        await dataSdk.set(dataSdk.ref(db, path), value);
      },
      async submitTicket(ticketId, ticket) {
        const { auth, dataSdk, db } = await data();
        const record = dataSdk.ref(db, `redemptions/${ticketId}`);
        const value = { ...ticket, stationUid: auth.currentUser.uid };
        const identity = ['stationUid', 'station', 'code', 'time', 'timestamp'];
        const sameTicket = (saved) => saved && identity.every((field) => saved[field] === value[field]);
        const containsUpdate = (saved) => sameTicket(saved) && saved.lines >= value.lines && saved.prizes >= value.prizes
          && (value.finalized === false || saved.finalized !== false);
        const result = await dataSdk.runTransaction(record, (current) => {
          if (current === null) return value;
          if (!sameTicket(current) || current.finalized !== false || containsUpdate(current)) return;
          return {
            ...current,
            lines: Math.max(current.lines, value.lines),
            prizes: Math.max(current.prizes, value.prizes),
            finalized: value.finalized !== false
          };
        }, { applyLocally: false });
        if (!result.committed && !containsUpdate(result.snapshot.val())) {
          throw new Error('兌換紀錄識別碼衝突');
        }
      },
      async changeRedemption(id, wasRedeemed, redeemedAt) {
        const { dataSdk, db } = await data();
        const record = dataSdk.ref(db, `redemptions/${id}`);
        const currentRecord = await dataSdk.get(record);
        if (!currentRecord.exists() || currentRecord.val().finalized === false
          || Boolean(currentRecord.val().redeemed) !== wasRedeemed) return false;
        const result = await dataSdk.runTransaction(record, (current) => {
          if (current === null) return null;
          if (current.finalized === false || Boolean(current.redeemed) !== wasRedeemed) return;
          return { ...current, redeemed: !wasRedeemed, redeemedAt };
        }, { applyLocally: false });
        return result.committed && result.snapshot.exists();
      }
    };
  }

  window.XmasCloud = { forRole };
})();
