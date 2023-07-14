const OneSignalTracking = {
  subscribed: false,
  init: function () {
    if (OneSignalTracking.subscribed) return;
    OneSignalTracking.subscribed = true;
    OneSignal.push(function () {
      OneSignal.on('subscriptionChange', function (isSubscribed) {
        if (isSubscribed) {
          OneSignal.getUserId(function (playerId) {
            OneSignalTracking.addTracking(playerId);
            setTimeout(function () { OneSignalTracking.updateOneSignal(); }, 100);
          });
        }
      });
      OneSignal.isPushNotificationsEnabled(function (isEnabled) {
        if (isEnabled) {
          OneSignal.getUserId(function (playerId) {
            OneSignalTracking.addTracking(playerId);
            setTimeout(function () { OneSignalTracking.updateOneSignal(); }, 100);
          });
        }
      });
    });
  },
  getUnixTime: function () { return (new Date().getTime() / 1000 | 0); },
  setUserTags: function () {
    OneSignal.sendTags({
      id: MBN.id,
      user_id: MBN.user_uid,
      real_name: MBN.full_name,
      user_mobile: MBN.phone,
      user_type: MBN.user_type_id,
      user_is_agent: MBN.is_agent
    }, function () {  });
  },
  addTracking: function (player_id) {
    const key = 'mbn_onesignal';
    const mbn_onesignal = JSON.parse(localStorage.getItem(key)) || { player_id: '', id: 0, user_id: '', time: 0 };
    const time = (new Date().getTime() / 1000 | 0);
    if (mbn_onesignal.time + 86400 > time) {
      if (mbn_onesignal.player_id === player_id && mbn_onesignal.user_id === MBN.user_uid) {
        return;
      }
    }
    localStorage.setItem(key, JSON.stringify({ player_id, id: MBN.id, user_id: MBN.user_uid, time }));

    // fetch('/Tracking/Addtracking', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json'
    //   },
    //   body: JSON.stringify({ id: player_id })
    // }).then(function (response) {
    //   return response.json();
    // }).then(function (data) {
    //   if (data.Status === true) {
    //     mbn_onesignal.player_id = player_id;
    //     mbn_onesignal.user_id = MBN.user_uid;
    //     mbn_onesignal.time = getUnixTime();
    //     localStorage.setItem('mbn_onesignal', JSON.stringify(mbn_onesignal));
    //   }
    // });
  },
  updateOneSignal: function () {
    OneSignalTracking.counter += 1;
    if (OneSignalTracking.counter > 100) return;

    if (typeof MBN === 'undefined') {
      setTimeout(function () { OneSignalTracking.updateOneSignal(); }, 100);
      return;
    }

    try {
      if (MBN.id > 0) {
        OneSignal.setExternalUserId(MBN.user_uid);
        OneSignalTracking.setUserTags();
      }
    } catch (e) {
      console.log(e);
    }
  }
};

export const initOneSignal = () => { OneSignalTracking.init(); }