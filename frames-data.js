// ===== نظام الإطارات - روابط مباشرة (بدون Base64) =====

(function () {

  var BASE_URL = 'https://www.ap9ap.com/addons/aps_store_gold/files/frame/';

  var FRAMES_LIST = [
    { id: 'f24' },
    { id: 'f2'  },
    { id: 'f3'  },
    { id: 'f4'  },
    { id: 'f6'  },
    { id: 'f5'  },
    { id: 'f8'  },
    { id: 'f9'  },
    { id: 'f10' },
    { id: 'f12' },
    { id: 'f11' },
    { id: 'f13' },
    { id: 'f15' },
    { id: 'f16' },
    { id: 'f18' },
    { id: 'f19' },
    { id: 'f22' },
    { id: 'f23' },
    { id: 'f1'  }
  ].map(function(f) {
    return {
      id:       f.id,
      name:     f.id,
      url:      BASE_URL + f.id + '.webp',
      category: f.id,
      isPaid:   false
    };
  });

  // ===== جلب رابط إطار مباشرة =====
  function getFrameUrl(frameId) {
    var frame = FRAMES_LIST.find(function(f) { return f.id === frameId; });
    return Promise.resolve(frame ? frame.url : null);
  }

  // ===== تهيئة =====
  function initFrames() {
    // بناء كاش بسيط من الروابط المباشرة
    var cached = {};
    FRAMES_LIST.forEach(function(f) {
      cached[f.id] = f.url;
    });

    window.framesCache = cached;
    window.framesList  = FRAMES_LIST;

    console.log('✅ نظام الإطارات جاهز -', FRAMES_LIST.length, 'إطار (روابط مباشرة)');

    document.dispatchEvent(new CustomEvent('framesReady', {
      detail: { frames: FRAMES_LIST, cache: cached }
    }));
  }

  // ===== API عامة =====
  window.FramesSystem = {
    getUrl:  getFrameUrl,
    getList: function() { return FRAMES_LIST; },

    addFrame: function(frameData) {
      var exists = FRAMES_LIST.find(function(f) { return f.id === frameData.id; });
      if (!exists) {
        FRAMES_LIST.push(frameData);
        if (window.framesCache) window.framesCache[frameData.id] = frameData.url;
      }
      return Promise.resolve(frameData.url);
    },

    removeFrame: function(frameId) {
      if (window.framesCache) delete window.framesCache[frameId];
      return Promise.resolve();
    }
  };

  // ===== تشغيل فوري =====
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFrames);
  } else {
    initFrames();
  }

  console.log('✅ frames-data.js loaded');

})();
