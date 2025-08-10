(function(){
    var script = {
 "start": "this.init(); this.visibleComponentsIfPlayerFlagEnabled([this.Button_485BFF41_598E_3DB2_41A9_33F36E014467], 'gyroscopeAvailable'); this.syncPlaylists([this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist,this.mainPlayList]); if(!this.get('fullscreenAvailable')) { [this.Button_4CF1FD24_5A86_3DF2_41B3_7CDBA2E3D44A].forEach(function(component) { component.set('visible', false); }) }; this.playAudioList([this.audio_8B392BAF_9542_84AD_41DD_28520C91EF95])",
 "buttonToggleMute": "this.Button_4C5C0864_5A8E_C472_41C4_7C0748488A41",
 "scripts": {
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, exclude){  var self = this; var item = playList.get('items')[index]; var media = item.get('media'); var player = item.get('player'); var caller = media.get('id'); var endFunc = function(){ if(playList.get('selectedIndex') != index) { if(hasState){ player.unbind('stateChange', stateChangeFunc, self); } self.resumeGlobalAudios(caller); } }; var stateChangeFunc = function(event){ var state = event.data.state; if(state == 'stopped'){ this.resumeGlobalAudios(caller); } else if(state == 'playing'){ this.pauseGlobalAudios(caller, exclude); } }; var mediaClass = media.get('class'); var hasState = mediaClass == 'Video360' || mediaClass == 'Video'; if(hasState){ player.bind('stateChange', stateChangeFunc, this); } this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunc, endFunc); },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "openLink": function(url, name){  if(url == location.href) { return; } var isElectron = (window && window.process && window.process.versions && window.process.versions['electron']) || (navigator && navigator.userAgent && navigator.userAgent.indexOf('Electron') >= 0); if (name == '_blank' && isElectron) { if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf' || url.startsWith('file://')) { var shell = window.require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else if(isElectron && (name == '_top' || name == '_self')) { window.location = url; } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "unregisterKey": function(key){  delete window[key]; },
  "setStartTimeVideo": function(video, time){  var items = this.getPlayListItems(video); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; var player = item.get('player'); if(player.get('video') == video && player.get('state') == 'playing') { player.seek(time); } else { startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } } },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose.call(this, true); } }; var onBeginFunction = function() { item.unbind('begin', onBeginFunction, self); var media = item.get('media'); if(media.get('class') != 'Panorama' || (media.get('camera') != undefined && media.get('camera').get('initialSequence') != undefined)){ player.bind('stateChange', stateChangeFunction, self); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose.call(this, false); } }; var disposeCallback = function(){ dispose.call(this, false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, this); }; itemDispatcher.bind('end', restoreInitialPositionFunction, this); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } if(player){ item.unbind('begin', onBeginFunction, this); player.unbind('stateChange', stateChangeFunction, this); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, this); } } if(sameViewerArea){ var currentMedia = this.getMediaFromPlayer(player); if(currentMedia == undefined || currentMedia == item.get('media')){ playListDispatcher.set('selectedIndex', indexDispatcher); } if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, this); } else{ viewerArea.set('visible', viewerVisibility); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { mediaDispatcher = this.getMediaFromPlayer(currentPlayer); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var player = item.get('player'); var viewerArea = player.get('viewerArea'); var viewerVisibility = viewerArea.get('visible'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var buttons = []; var addButtons = function(property){ var value = player.get(property); if(value == undefined) return; if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } if(player != itemDispatcher.get('player') || !mediaDispatcherByParam){ item.bind('begin', onBeginFunction, self); } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "existsKey": function(key){  return key in window; },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  var keepVisibility = this.getKey('keepVisibility_' + component.get('id')); if(keepVisibility) return; this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "keepComponentVisibility": function(component, keep){  var key = 'keepVisibility_' + component.get('id'); var value = this.getKey(key); if(value == undefined && keep) { this.registerKey(key, keep); } else if(value != undefined && !keep) { this.unregisterKey(key); } },
  "getMediaFromPlayer": function(player){  switch(player.get('class')){ case 'PanoramaPlayer': return player.get('panorama') || player.get('video'); case 'VideoPlayer': case 'Video360Player': return player.get('video'); case 'PhotoAlbumPlayer': return player.get('photoAlbum'); case 'MapPlayer': return player.get('map'); } },
  "setStartTimeVideoSync": function(video, player){  this.setStartTimeVideo(video, player.get('currentTime')); },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var buttons = player.get('buttonPlayPause'); if(typeof buttons !== 'undefined' && player.get('state') == 'playing'){ if(!Array.isArray(buttons)) buttons = [buttons]; for(var i = 0; i<buttons.length; ++i) buttons[i].set('pressed', true); } },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined || !(caller in window.pauseGlobalAudiosState)) return; var audiosPaused = window.pauseGlobalAudiosState[caller]; delete window.pauseGlobalAudiosState[caller]; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = audiosPaused.length-1; j>=0; --j) { var a = audiosPaused[j]; if(objAudios.indexOf(a) != -1) audiosPaused.splice(j, 1); } } for (var i = 0, count = audiosPaused.length; i<count; ++i) { var a = audiosPaused[i]; if (a.get('state') == 'paused') a.play(); } },
  "historyGoForward": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.forward(); } },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; if(this.getPlayListItemByMedia(playList, media) != undefined) return playList; } return undefined; },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "getMediaWidth": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxW=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('width') > maxW) maxW = r.get('width'); } return maxW; }else{ return r.get('width') } default: return media.get('width'); } },
  "getPixels": function(value){  var result = new RegExp('((\\+|\\-)?\\d+(\\.\\d*)?)(px|vw|vh|vmin|vmax)?', 'i').exec(value); if (result == undefined) { return 0; } var num = parseFloat(result[1]); var unit = result[4]; var vw = this.rootPlayer.get('actualWidth') / 100; var vh = this.rootPlayer.get('actualHeight') / 100; switch(unit) { case 'vw': return num * vw; case 'vh': return num * vh; case 'vmin': return num * Math.min(vw, vh); case 'vmax': return num * Math.max(vw, vh); default: return num; } },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties, stopAudios){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); if(stopAudios) { self.resumeGlobalAudios(); } }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); if(stopAudios) { this.pauseGlobalAudios(); } popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "getKey": function(key){  return window[key]; },
  "autotriggerAtStart": function(playList, callback, once){  var onChange = function(event){ callback(); if(once == true) playList.unbind('change', onChange, this); }; playList.bind('change', onChange, this); },
  "getOverlays": function(media){  switch(media.get('class')){ case 'Panorama': var overlays = media.get('overlays').concat() || []; var frames = media.get('frames'); for(var j = 0; j<frames.length; ++j){ overlays = overlays.concat(frames[j].get('overlays') || []); } return overlays; case 'Video360': case 'Map': return media.get('overlays') || []; default: return []; } },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "getPanoramaOverlayByName": function(panorama, name){  var overlays = this.getOverlays(panorama); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } return undefined; },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "init": function(){  if(!Object.hasOwnProperty('values')) { Object.values = function(o){ return Object.keys(o).map(function(e) { return o[e]; }); }; } var history = this.get('data')['history']; var playListChangeFunc = function(e){ var playList = e.source; var index = playList.get('selectedIndex'); if(index < 0) return; var id = playList.get('id'); if(!history.hasOwnProperty(id)) history[id] = new HistoryData(playList); history[id].add(index); }; var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i) { var playList = playLists[i]; playList.bind('change', playListChangeFunc, this); } },
  "pauseGlobalAudios": function(caller, exclude){  if (window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; if (window.pauseGlobalAudiosList == undefined) window.pauseGlobalAudiosList = []; if (caller in window.pauseGlobalAudiosState) { return; } var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if (window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); var audiosPaused = []; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = 0; j<objAudios.length; ++j) { var a = objAudios[j]; if(audiosPaused.indexOf(a) == -1) audiosPaused.push(a); } } window.pauseGlobalAudiosState[caller] = audiosPaused; for (var i = 0, count = audios.length; i < count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); audiosPaused.push(a); } } },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "changeBackgroundWhilePlay": function(playList, index, color){  var stopFunction = function(event){ playListItem.unbind('stop', stopFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playListItem.bind('stop', stopFunction, this); } },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "setMainMediaByIndex": function(index){  var item = undefined; if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); item = this.mainPlayList.get('items')[index]; } return item; },
  "setOverlayBehaviour": function(overlay, media, action){  var executeFunc = function() { switch(action){ case 'triggerClick': this.triggerOverlay(overlay, 'click'); break; case 'stop': case 'play': case 'pause': overlay[action](); break; case 'togglePlayPause': case 'togglePlayStop': if(overlay.get('state') == 'playing') overlay[action == 'togglePlayPause' ? 'pause' : 'stop'](); else overlay.play(); break; } if(window.overlaysDispatched == undefined) window.overlaysDispatched = {}; var id = overlay.get('id'); window.overlaysDispatched[id] = true; setTimeout(function(){ delete window.overlaysDispatched[id]; }, 2000); }; if(window.overlaysDispatched != undefined && overlay.get('id') in window.overlaysDispatched) return; var playList = this.getPlayListWithMedia(media, true); if(playList != undefined){ var item = this.getPlayListItemByMedia(playList, media); if(playList.get('items').indexOf(item) != playList.get('selectedIndex')){ var beginFunc = function(e){ item.unbind('begin', beginFunc, this); executeFunc.call(this); }; item.bind('begin', beginFunc, this); return; } } executeFunc.call(this); },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, stopAudios){  var self = this; var closeFunction = function(){ playList.set('selectedIndex', -1); self.MainViewer.set('toolTipEnabled', true); if(stopAudios) { self.resumeGlobalAudios(); } this.resumePlayers(playersPaused, !stopAudios); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var getWinValue = function(property){ return w.get(property) || 0; }; var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = self.getMediaWidth(media); var mediaHeight = self.getMediaHeight(media); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = getWinValue('footerHeight'); var headerHeight = getWinValue('headerHeight'); if(!headerHeight) { var closeButtonHeight = getWinValue('closeButtonIconHeight') + getWinValue('closeButtonPaddingTop') + getWinValue('closeButtonPaddingBottom'); var titleHeight = self.getPixels(getWinValue('titleFontSize')) + getWinValue('titlePaddingTop') + getWinValue('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += getWinValue('headerPaddingTop') + getWinValue('headerPaddingBottom'); } var contentWindowWidth = windowWidth - getWinValue('bodyPaddingLeft') - getWinValue('bodyPaddingRight') - getWinValue('paddingLeft') - getWinValue('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - getWinValue('bodyPaddingTop') - getWinValue('bodyPaddingBottom') - getWinValue('paddingTop') - getWinValue('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + getWinValue('bodyPaddingLeft') + getWinValue('bodyPaddingRight') + getWinValue('paddingLeft') + getWinValue('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + getWinValue('bodyPaddingTop') + getWinValue('bodyPaddingBottom') + getWinValue('paddingTop') + getWinValue('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - getWinValue('actualWidth')) * 0.5); w.set('y', (parentHeight - getWinValue('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var mediaClass = media.get('class'); var isVideo = mediaClass == 'Video' || mediaClass == 'Video360'; playList.set('selectedIndex', 0); if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); playList.get('items')[0].get('player').play(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); if(stopAudios) { this.pauseGlobalAudios(); } var playersPaused = this.pauseCurrentPlayers(!stopAudios); w.bind('close', closeFunction, this); w.show(this, true); },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "shareWhatsapp": function(url){  window.open('https://api.whatsapp.com/send/?text=' + encodeURIComponent(url), '_blank'); },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchDevice') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "triggerOverlay": function(overlay, eventName){  if(overlay.get('areas') != undefined) { var areas = overlay.get('areas'); for(var i = 0; i<areas.length; ++i) { areas[i].trigger(eventName); } } else { overlay.trigger(eventName); } },
  "initGA": function(){  var sendFunc = function(category, event, label) { ga('send', 'event', category, event, label); }; var media = this.getByClassName('Panorama'); media = media.concat(this.getByClassName('Video360')); media = media.concat(this.getByClassName('Map')); for(var i = 0, countI = media.length; i<countI; ++i){ var m = media[i]; var mediaLabel = m.get('label'); var overlays = this.getOverlays(m); for(var j = 0, countJ = overlays.length; j<countJ; ++j){ var overlay = overlays[j]; var overlayLabel = overlay.get('data') != undefined ? mediaLabel + ' - ' + overlay.get('data')['label'] : mediaLabel; switch(overlay.get('class')) { case 'HotspotPanoramaOverlay': case 'HotspotMapOverlay': var areas = overlay.get('areas'); for (var z = 0; z<areas.length; ++z) { areas[z].bind('click', sendFunc.bind(this, 'Hotspot', 'click', overlayLabel), this); } break; case 'CeilingCapPanoramaOverlay': case 'TripodCapPanoramaOverlay': overlay.bind('click', sendFunc.bind(this, 'Cap', 'click', overlayLabel), this); break; } } } var components = this.getByClassName('Button'); components = components.concat(this.getByClassName('IconButton')); for(var i = 0, countI = components.length; i<countI; ++i){ var c = components[i]; var componentLabel = c.get('data')['name']; c.bind('click', sendFunc.bind(this, 'Skin', 'click', componentLabel), this); } var items = this.getByClassName('PlayListItem'); var media2Item = {}; for(var i = 0, countI = items.length; i<countI; ++i) { var item = items[i]; var media = item.get('media'); if(!(media.get('id') in media2Item)) { item.bind('begin', sendFunc.bind(this, 'Media', 'play', media.get('label')), this); media2Item[media.get('id')] = item; } } },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return audio; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); return audio; },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ var item = items[i]; if(item.get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return item; } } },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction.call(this); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); if(endObject == undefined) endObject = camera.get('idleSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "getPlayListItemByMedia": function(playList, media){  var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media) return item; } return undefined; },
  "getMediaHeight": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxH=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('height') > maxH) maxH = r.get('height'); } return maxH; }else{ return r.get('height') } default: return media.get('height'); } },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if (timeoutUserInteractionID) clearTimeout(timeoutUserInteractionID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return audio; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } return this.playGlobalAudio(audio, endCallback); },
  "registerKey": function(key, value){  window[key] = value; },
  "historyGoBack": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.back(); } }
 },
 "paddingBottom": 0,
 "children": [
  "this.MainViewer",
  "this.Container_1B9AAD00_16C4_0505_41B5_6F4AE0747E48",
  "this.Container_0A760F11_3BA1_BFAE_41CD_32268FCAF8B4",
  "this.Container_1B99BD00_16C4_0505_41A4_A3C2452B0288",
  "this.Container_062AB830_1140_E215_41AF_6C9D65345420",
  "this.Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15",
  "this.Container_221B1648_0C06_E5FD_417F_E6FCCCB4A6D7",
  "this.Container_2F8BB687_0D4F_6B7F_4190_9490D02FBC41",
  "this.Container_2A1A5C4D_0D3B_DFF0_41A9_8FC811D03C8E",
  "this.Container_06C41BA5_1140_A63F_41AE_B0CBD78DEFDC",
  "this.IconButton_88D589EB_9542_84D4_41C5_25419BDAA4D8"
 ],
 "id": "rootPlayer",
 "width": "100%",
 "defaultVRPointer": "laser",
 "contentOpaque": false,
 "class": "Player",
 "verticalAlign": "top",
 "desktopMipmappingEnabled": false,
 "definitions": [{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_camera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_camera",
 "automaticZoomSpeed": 10
},
{
 "mouseControlMode": "drag_acceleration",
 "touchControlMode": "drag_rotation",
 "id": "MainViewerPanoramaPlayer",
 "class": "PanoramaPlayer",
 "viewerArea": "this.MainViewer",
 "displayPlaybackBar": true,
 "gyroscopeEnabled": true,
 "buttonToggleHotspots": "this.Button_4DE935B8_5A86_4CD2_41A9_D487E3DF3FBA",
 "buttonCardboardView": "this.Button_4D1C404A_5A87_C3B6_41BC_63B811C40CD0",
 "gyroscopeVerticalDraggingEnabled": true,
 "buttonToggleGyroscope": "this.Button_485BFF41_598E_3DB2_41A9_33F36E014467"
},
{
 "initialPosition": {
  "yaw": -79.45,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_8A7B3026_9542_835F_41C1_F998EFB3A083",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -33.42,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_8BE5CFC6_9542_9CDF_41C6_E690B539F33B",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -96.81,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_88D8607D_9542_83AC_41DD_D3F4E61DC1EC",
 "automaticZoomSpeed": 10
},
{
 "label": "006",
 "id": "panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": 97.43,
   "yaw": 80.75,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B"
  },
  {
   "backwardYaw": 91.69,
   "yaw": 89.09,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_998C9026_94C1_835C_41C5_3766C9B48B36"
  },
  {
   "backwardYaw": -0.69,
   "yaw": -175.57,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8"
  }
 ],
 "partial": false,
 "overlays": [
  "this.overlay_812CCEC4_94CE_9CDC_41D9_F09333805969",
  "this.overlay_829F3879_94C1_83B5_41C9_BA7E496A1202",
  "this.overlay_825998EC_94C1_84AC_41E1_6CEA62BBD244"
 ],
 "thumbnailUrl": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_t.jpg",
 "hfovMax": 130,
 "pitch": 0,
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_0/f/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_0/f/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_0/f/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_0/u/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_0/u/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_0/u/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_t.jpg",
   "back": {
    "levels": [
     {
      "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_0/b/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_0/b/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_0/b/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_0/d/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_0/d/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_0/d/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "left": {
    "levels": [
     {
      "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_0/l/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_0/l/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_0/l/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_0/r/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_0/r/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_0/r/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   }
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": -3.04,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_8A22B00D_9542_836D_41AF_074CF1AC4DD7",
 "automaticZoomSpeed": 10
},
{
 "label": "001",
 "id": "panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_999B61D9_94C1_84F4_41E0_DB63893925C9",
   "class": "AdjacentPanorama"
  },
  {
   "backwardYaw": -142.74,
   "yaw": 43.95,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3"
  },
  {
   "backwardYaw": 146.58,
   "yaw": -39.84,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_99A51DC6_94C1_BCDC_41D9_075581943A10"
  }
 ],
 "partial": false,
 "overlays": [
  "this.overlay_877C407E_94C6_83AC_41D5_B482274054B6",
  "this.overlay_87998C3A_94C1_83B4_41C1_C50AB28A8778",
  "this.overlay_876BA076_94C2_83BF_41D8_3AEE5D433F0C",
  "this.overlay_87FF59EF_94C3_84AC_41D1_48BB5F739FAC"
 ],
 "thumbnailUrl": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_t.jpg",
 "hfovMax": 130,
 "pitch": 0,
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_0/f/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_0/f/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_0/f/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_0/u/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_0/u/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_0/u/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_t.jpg",
   "back": {
    "levels": [
     {
      "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_0/b/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_0/b/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_0/b/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_0/d/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_0/d/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_0/d/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "left": {
    "levels": [
     {
      "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_0/l/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_0/l/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_0/l/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_0/r/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_0/r/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_0/r/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   }
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_camera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 140.16,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_88C57083_9542_8355_41B2_6C4D94E72950",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -6.51,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_8A06DFF1_9542_9CB4_41B9_AFBD7D3BCAD9",
 "automaticZoomSpeed": 10
},
{
 "items": [
  {
   "media": "this.panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 0, 1)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_camera"
  },
  {
   "media": "this.panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 1, 2)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_camera"
  },
  {
   "media": "this.panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 2, 3)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_camera"
  },
  {
   "media": "this.panorama_99A51DC6_94C1_BCDC_41D9_075581943A10",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 3, 4)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_camera"
  },
  {
   "media": "this.panorama_999B61D9_94C1_84F4_41E0_DB63893925C9",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 4, 5)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_camera"
  },
  {
   "media": "this.panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 5, 6)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_camera"
  },
  {
   "media": "this.panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 6, 7)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_camera"
  },
  {
   "media": "this.panorama_998C9026_94C1_835C_41C5_3766C9B48B36",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 7, 8)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_998C9026_94C1_835C_41C5_3766C9B48B36_camera"
  },
  {
   "media": "this.panorama_99808419_94C1_8375_41BB_A78842FC52B0",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 8, 0)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_99808419_94C1_8375_41BB_A78842FC52B0_camera"
  }
 ],
 "id": "ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist",
 "class": "PlayList"
},
{
 "initialPosition": {
  "yaw": 178.79,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_8A492020_9542_8353_41B0_5B7BC927EEF2",
 "automaticZoomSpeed": 10
},
{
 "label": "008",
 "id": "panorama_998C9026_94C1_835C_41C5_3766C9B48B36",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": -89.96,
   "yaw": 100.55,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B"
  },
  {
   "backwardYaw": 89.09,
   "yaw": 91.69,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798"
  },
  {
   "backwardYaw": 176.96,
   "yaw": -1.21,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_99808419_94C1_8375_41BB_A78842FC52B0"
  }
 ],
 "partial": false,
 "overlays": [
  "this.overlay_839D9454_94C2_83FC_41C9_57CB3266F282",
  "this.overlay_83A724FF_94C2_8CAD_41D3_69A68F768466",
  "this.overlay_83465557_94C2_8DFD_41B5_58C85DC4E8FC"
 ],
 "thumbnailUrl": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_t.jpg",
 "hfovMax": 130,
 "pitch": 0,
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_0/f/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_0/f/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_0/f/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_0/u/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_0/u/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_0/u/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_t.jpg",
   "back": {
    "levels": [
     {
      "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_0/b/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_0/b/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_0/b/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_0/d/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_0/d/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_0/d/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "left": {
    "levels": [
     {
      "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_0/l/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_0/l/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_0/l/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_0/r/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_0/r/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_0/r/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   }
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "label": "002",
 "id": "panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": 43.95,
   "yaw": -142.74,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A"
  },
  {
   "backwardYaw": 91.74,
   "yaw": -88.38,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_999B61D9_94C1_84F4_41E0_DB63893925C9"
  },
  {
   "backwardYaw": 83.19,
   "yaw": -88.56,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_99A51DC6_94C1_BCDC_41D9_075581943A10"
  }
 ],
 "partial": false,
 "overlays": [
  "this.overlay_87B94C84_94C1_8353_41CB_988C9C2E88A6",
  "this.overlay_8033B2E8_94DE_84D3_41D8_78F144B207B4",
  "this.overlay_809BF3F2_94DE_84B5_41E1_3D027B498EF4",
  "this.overlay_82C26CDF_94DF_9CEC_41E1_82FBF164D03A"
 ],
 "thumbnailUrl": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_t.jpg",
 "hfovMax": 130,
 "pitch": 0,
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_0/f/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_0/f/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_0/f/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_0/u/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_0/u/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_0/u/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_t.jpg",
   "back": {
    "levels": [
     {
      "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_0/b/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_0/b/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_0/b/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_0/d/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_0/d/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_0/d/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "left": {
    "levels": [
     {
      "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_0/l/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_0/l/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_0/l/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_0/r/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_0/r/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_0/r/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   }
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": 178.79,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_8A59901A_9542_8374_41D2_629643D3EA72",
 "automaticZoomSpeed": 10
},
{
 "items": [
  {
   "media": "this.panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_camera"
  },
  {
   "media": "this.panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_camera"
  },
  {
   "media": "this.panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_camera"
  },
  {
   "media": "this.panorama_99A51DC6_94C1_BCDC_41D9_075581943A10",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_camera"
  },
  {
   "media": "this.panorama_999B61D9_94C1_84F4_41E0_DB63893925C9",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_camera"
  },
  {
   "media": "this.panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_camera"
  },
  {
   "media": "this.panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_camera"
  },
  {
   "media": "this.panorama_998C9026_94C1_835C_41C5_3766C9B48B36",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_998C9026_94C1_835C_41C5_3766C9B48B36_camera"
  },
  {
   "media": "this.panorama_99808419_94C1_8375_41BB_A78842FC52B0",
   "end": "this.trigger('tourEnded')",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 0)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_99808419_94C1_8375_41BB_A78842FC52B0_camera"
  }
 ],
 "id": "mainPlayList",
 "class": "PlayList"
},
{
 "initialPosition": {
  "yaw": -94.13,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_88CCE089_9542_8355_41E1_A25B9276E110",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_998C9026_94C1_835C_41C5_3766C9B48B36_camera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -88.31,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_88AF4063_9542_83D4_41DF_DE1BCBDEC809",
 "automaticZoomSpeed": 10
},
{
 "class": "MediaAudio",
 "audio": {
  "mp3Url": "media/audio_8B392BAF_9542_84AD_41DD_28520C91EF95.mp3",
  "oggUrl": "media/audio_8B392BAF_9542_84AD_41DD_28520C91EF95.ogg",
  "class": "AudioResource"
 },
 "autoplay": true,
 "id": "audio_8B392BAF_9542_84AD_41DD_28520C91EF95",
 "data": {
  "label": "Ambaseel"
 }
},
{
 "displayOriginPosition": {
  "hfov": 165,
  "class": "RotationalCameraDisplayPosition",
  "yaw": 0,
  "pitch": -90,
  "stereographicFactor": 1
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "displayMovements": [
  {
   "easing": "linear",
   "duration": 1000,
   "class": "TargetRotationalCameraDisplayMovement"
  },
  {
   "easing": "cubic_in_out",
   "targetStereographicFactor": 0,
   "duration": 3000,
   "class": "TargetRotationalCameraDisplayMovement",
   "targetPitch": 0
  }
 ],
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_camera",
 "automaticZoomSpeed": 10
},
{
 "label": "007",
 "id": "panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": 100.55,
   "yaw": -89.96,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_998C9026_94C1_835C_41C5_3766C9B48B36"
  },
  {
   "backwardYaw": 80.75,
   "yaw": 97.43,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798"
  }
 ],
 "partial": false,
 "overlays": [
  "this.overlay_82036525_94C2_8D5D_41C1_653705730B37",
  "this.overlay_83F273BD_94C2_84AD_41DB_B5A1714CB14A"
 ],
 "thumbnailUrl": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_t.jpg",
 "hfovMax": 130,
 "pitch": 0,
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_0/f/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_0/f/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_0/f/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_0/u/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_0/u/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_0/u/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_t.jpg",
   "back": {
    "levels": [
     {
      "url": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_0/b/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_0/b/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_0/b/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_0/d/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_0/d/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_0/d/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "left": {
    "levels": [
     {
      "url": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_0/l/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_0/l/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_0/l/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_0/r/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_0/r/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_0/r/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   }
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": -99.25,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_8A6B102B_9542_8354_41B4_6F4FEB395B56",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 91.62,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_8BEA5FD6_9542_9CFC_41DF_1064D2A43328",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -136.05,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_88D5F071_9542_83B5_41D6_8F886D145FC9",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -90.91,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_8A3F6006_9542_835C_41BE_BF8FEAA79FBC",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 90.04,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_8A0B4FFF_9542_9CAC_41DC_9A6B600C30D1",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_camera",
 "automaticZoomSpeed": 10
},
{
 "label": "009",
 "id": "panorama_99808419_94C1_8375_41BB_A78842FC52B0",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3",
   "class": "AdjacentPanorama"
  },
  {
   "backwardYaw": -1.21,
   "yaw": 176.96,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_998C9026_94C1_835C_41C5_3766C9B48B36"
  }
 ],
 "partial": false,
 "overlays": [
  "this.overlay_83ABAF20_94C7_7D54_41D1_365D8C285231",
  "this.overlay_8C5DB06C_94C7_83D3_41C5_B81F054B2194",
  "this.overlay_8DBAB40D_94C7_836D_41E1_D39221958DE6"
 ],
 "thumbnailUrl": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_t.jpg",
 "hfovMax": 130,
 "pitch": 0,
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_0/f/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_0/f/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_0/f/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_0/u/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_0/u/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_0/u/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_t.jpg",
   "back": {
    "levels": [
     {
      "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_0/b/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_0/b/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_0/b/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_0/d/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_0/d/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_0/d/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "left": {
    "levels": [
     {
      "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_0/l/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_0/l/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_0/l/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_0/r/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_0/r/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_0/r/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   }
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_camera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -82.57,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_88A0405D_9542_83EC_41B9_FF6AEF3DB295",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_99808419_94C1_8375_41BB_A78842FC52B0_camera",
 "automaticZoomSpeed": 10
},
{
 "label": "004",
 "id": "panorama_999B61D9_94C1_84F4_41E0_DB63893925C9",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": -88.38,
   "yaw": 91.74,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3"
  },
  {
   "backwardYaw": -84.56,
   "yaw": 85.87,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_99A51DC6_94C1_BCDC_41D9_075581943A10"
  },
  {
   "backwardYaw": 173.49,
   "yaw": -1.21,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8"
  }
 ],
 "partial": false,
 "overlays": [
  "this.overlay_80201970_94C1_85B3_41D2_C7B44EB96B38",
  "this.overlay_81FD1CB8_94C1_7CB3_41DF_5007688FBA8B",
  "this.overlay_81582AF6_94C2_84BC_41A1_307FAC1B535E"
 ],
 "thumbnailUrl": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_t.jpg",
 "hfovMax": 130,
 "pitch": 0,
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_0/f/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_0/f/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_0/f/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_0/u/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_0/u/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_0/u/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_t.jpg",
   "back": {
    "levels": [
     {
      "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_0/b/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_0/b/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_0/b/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_0/d/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_0/d/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_0/d/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "left": {
    "levels": [
     {
      "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_0/l/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_0/l/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_0/l/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_0/r/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_0/r/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_0/r/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   }
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": 95.44,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_8A112FE1_9542_9CD4_41D4_51CDC08CDF3B",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 91.44,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_88F7508F_9542_836C_41CC_DB10492139A3",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -88.26,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_88DE4077_9542_83BD_41C7_77365B9C8C11",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 37.26,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_8BFFEFB5_9542_9CBC_41C5_86066EE01E31",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 4.43,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_8A576013_9542_8374_41CC_75EA1EB4EF0E",
 "automaticZoomSpeed": 10
},
{
 "label": "003",
 "id": "panorama_99A51DC6_94C1_BCDC_41D9_075581943A10",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": -39.84,
   "yaw": 146.58,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A"
  },
  {
   "backwardYaw": 85.87,
   "yaw": -84.56,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_999B61D9_94C1_84F4_41E0_DB63893925C9"
  },
  {
   "backwardYaw": -88.56,
   "yaw": 83.19,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3"
  }
 ],
 "partial": false,
 "overlays": [
  "this.overlay_80EBEC9A_94DE_8377_41D2_5FACAA741DD8",
  "this.overlay_818D40EC_94DE_84AC_41BF_61FBB0095B9C",
  "this.overlay_820FFDA9_94C1_7D55_41D3_BB4B67839CD0"
 ],
 "thumbnailUrl": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_t.jpg",
 "hfovMax": 130,
 "pitch": 0,
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_0/f/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_0/f/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_0/f/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_0/u/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_0/u/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_0/u/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_t.jpg",
   "back": {
    "levels": [
     {
      "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_0/b/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_0/b/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_0/b/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_0/d/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_0/d/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_0/d/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "left": {
    "levels": [
     {
      "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_0/l/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_0/l/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_0/l/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_0/r/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_0/r/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_0/r/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   }
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": 179.31,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_88A8706A_9542_83D4_41D5_0F56203670D7",
 "automaticZoomSpeed": 10
},
{
 "label": "005",
 "id": "panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": -175.57,
   "yaw": -0.69,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798"
  },
  {
   "backwardYaw": -1.21,
   "yaw": 173.49,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_999B61D9_94C1_84F4_41E0_DB63893925C9"
  }
 ],
 "partial": false,
 "overlays": [
  "this.overlay_816777CC_94CE_8CD3_41DE_E3A04D6822C5",
  "this.overlay_81274DA2_94CF_7D57_41BE_4C8BABAF23CC"
 ],
 "thumbnailUrl": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_t.jpg",
 "hfovMax": 130,
 "pitch": 0,
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_0/f/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_0/f/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_0/f/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_0/u/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_0/u/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_0/u/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_t.jpg",
   "back": {
    "levels": [
     {
      "url": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_0/b/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_0/b/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_0/b/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_0/d/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_0/d/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_0/d/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "left": {
    "levels": [
     {
      "url": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_0/l/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_0/l/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_0/l/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_0/r/0/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "width": 1536,
      "class": "TiledImageResourceLevel",
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_0/r/1/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "width": 1024,
      "class": "TiledImageResourceLevel",
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_0/r/2/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "width": 512,
      "class": "TiledImageResourceLevel",
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ],
    "class": "ImageResource"
   }
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_camera",
 "automaticZoomSpeed": 10
},
{
 "textDecoration": "none",
 "fontColor": "#FFFFFF",
 "paddingBottom": 0,
 "rollOverBackgroundColor": [
  "#CE6700"
 ],
 "pressedRollOverBackgroundColor": [
  "#CE6700"
 ],
 "id": "Button_4C5C0864_5A8E_C472_41C4_7C0748488A41",
 "width": 60,
 "backgroundColorRatios": [
  0
 ],
 "fontFamily": "Arial",
 "iconHeight": 30,
 "class": "Button",
 "verticalAlign": "middle",
 "shadowSpread": 1,
 "iconURL": "skin/Button_4C5C0864_5A8E_C472_41C4_7C0748488A41.png",
 "shadowColor": "#000000",
 "iconBeforeLabel": true,
 "layout": "horizontal",
 "minHeight": 1,
 "paddingLeft": 0,
 "pressedIconHeight": 30,
 "borderRadius": 0,
 "height": 60,
 "borderColor": "#000000",
 "pressedRollOverBackgroundColorRatios": [
  0
 ],
 "shadow": false,
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "backgroundColor": [
  "#F7931E"
 ],
 "fontSize": 12,
 "mode": "toggle",
 "propagateClick": false,
 "pressedIconWidth": 30,
 "fontStyle": "normal",
 "rollOverBackgroundOpacity": 1,
 "data": {
  "name": "Button Settings Mute"
 },
 "backgroundOpacity": 1,
 "pressedIconURL": "skin/Button_4C5C0864_5A8E_C472_41C4_7C0748488A41_pressed.png",
 "shadowBlurRadius": 6,
 "horizontalAlign": "center",
 "paddingRight": 0,
 "fontWeight": "normal",
 "gap": 5,
 "iconWidth": 30,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "cursor": "hand"
},
{
 "paddingBottom": 0,
 "transitionDuration": 500,
 "id": "MainViewer",
 "left": 0,
 "toolTipBackgroundColor": "#000000",
 "playbackBarBorderRadius": 0,
 "toolTipFontWeight": "normal",
 "playbackBarHeadBorderRadius": 0,
 "width": "100%",
 "class": "ViewerArea",
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadBorderColor": "#000000",
 "playbackBarHeadBorderSize": 0,
 "progressRight": 0,
 "progressOpacity": 1,
 "vrPointerSelectionColor": "#FF6600",
 "paddingLeft": 0,
 "transitionMode": "blending",
 "progressBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowColor": "#000000",
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "progressBackgroundColorDirection": "vertical",
 "toolTipFontStyle": "normal",
 "borderSize": 0,
 "progressBackgroundColorRatios": [
  0.01
 ],
 "height": "100%",
 "firstTransitionDuration": 0,
 "vrPointerSelectionTime": 2000,
 "toolTipShadowOpacity": 0,
 "playbackBarHeadShadow": true,
 "progressBottom": 0,
 "progressBackgroundOpacity": 1,
 "playbackBarProgressBorderColor": "#000000",
 "toolTipBorderRadius": 3,
 "playbackBarBottom": 5,
 "playbackBarOpacity": 1,
 "progressHeight": 10,
 "toolTipTextShadowBlurRadius": 3,
 "playbackBarLeft": 0,
 "progressBorderColor": "#FFFFFF",
 "paddingRight": 0,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "toolTipShadowColor": "#333333",
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "progressBarOpacity": 1,
 "toolTipShadowBlurRadius": 3,
 "toolTipDisplayTime": 2000,
 "toolTipBorderColor": "#767676",
 "toolTipPaddingTop": 7,
 "playbackBarHeadHeight": 15,
 "vrPointerColor": "#FFFFFF",
 "toolTipTextShadowOpacity": 0,
 "toolTipShadowSpread": 0,
 "progressBorderSize": 0,
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "toolTipPaddingLeft": 10,
 "progressLeft": 0,
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "playbackBarProgressOpacity": 1,
 "toolTipPaddingBottom": 7,
 "playbackBarBorderSize": 0,
 "progressBorderRadius": 0,
 "playbackBarBackgroundOpacity": 1,
 "playbackBarHeight": 10,
 "playbackBarHeadShadowOpacity": 0.7,
 "playbackBarBackgroundColorDirection": "vertical",
 "playbackBarHeadWidth": 6,
 "minHeight": 50,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "top": 0,
 "borderRadius": 0,
 "toolTipFontColor": "#FFFFFF",
 "progressBarBorderColor": "#0066FF",
 "playbackBarBorderColor": "#FFFFFF",
 "shadow": false,
 "playbackBarProgressBorderSize": 0,
 "displayTooltipInTouchScreens": true,
 "paddingTop": 0,
 "minWidth": 100,
 "playbackBarHeadShadowHorizontalLength": 0,
 "progressBarBackgroundColorRatios": [
  0
 ],
 "toolTipBorderSize": 1,
 "progressBarBorderSize": 0,
 "propagateClick": true,
 "playbackBarRight": 0,
 "playbackBarHeadOpacity": 1,
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "toolTipFontFamily": "Georgia",
 "toolTipOpacity": 0.5,
 "toolTipFontSize": 13,
 "playbackBarProgressBorderRadius": 0,
 "data": {
  "name": "Main Viewer"
 },
 "progressBarBorderRadius": 0,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "playbackBarHeadShadowBlurRadius": 3,
 "playbackBarHeadShadowColor": "#000000",
 "toolTipPaddingRight": 10,
 "playbackBarHeadShadowVerticalLength": 0
},
{
 "paddingBottom": 0,
 "children": [
  "this.Container_0542AAAA_3AA3_A6F3_41B2_0E208ADBBBE1",
  "this.Image_8F1BCC64_94C2_83D3_41DC_A3C21759624C"
 ],
 "id": "Container_1B9AAD00_16C4_0505_41B5_6F4AE0747E48",
 "left": "0%",
 "verticalAlign": "top",
 "right": "0%",
 "contentOpaque": false,
 "class": "Container",
 "layout": "absolute",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "0%",
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "scrollBarWidth": 10,
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "height": 112,
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "propagateClick": true,
 "overflow": "visible",
 "data": {
  "name": "--BUTTON SET"
 },
 "backgroundOpacity": 0,
 "scrollBarColor": "#000000",
 "horizontalAlign": "left",
 "paddingRight": 0,
 "gap": 10
},
{
 "paddingBottom": 0,
 "children": [
  "this.Button_4D1C404A_5A87_C3B6_41BC_63B811C40CD0",
  "this.Button_485BFF41_598E_3DB2_41A9_33F36E014467",
  "this.Button_4C5C0864_5A8E_C472_41C4_7C0748488A41",
  "this.Button_4DE935B8_5A86_4CD2_41A9_D487E3DF3FBA",
  "this.Button_4CF1FD24_5A86_3DF2_41B3_7CDBA2E3D44A"
 ],
 "id": "Container_0A760F11_3BA1_BFAE_41CD_32268FCAF8B4",
 "width": 60,
 "verticalAlign": "middle",
 "right": 15,
 "contentOpaque": false,
 "class": "Container",
 "layout": "vertical",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": 62,
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "scrollBarWidth": 10,
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "height": 300,
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "propagateClick": false,
 "overflow": "scroll",
 "data": {
  "name": "-button set"
 },
 "backgroundOpacity": 0,
 "scrollBarColor": "#000000",
 "horizontalAlign": "center",
 "visible": false,
 "paddingRight": 0,
 "gap": 0
},
{
 "paddingBottom": 0,
 "children": [
  "this.IconButton_7B212C50_3AA0_A1AF_41C5_F659ED22BD52",
  "this.IconButton_7B21DC51_3AA0_A251_41B1_CEAABC2475F8",
  "this.IconButton_7B21CC51_3AA0_A251_41C9_1ABF5F74EDA0",
  "this.IconButton_7B21FC51_3AA0_A251_41CC_46CDE74591EA",
  "this.IconButton_7B206C51_3AA0_A251_41A3_B3DB657BC52B",
  "this.IconButton_7B201C51_3AA0_A251_41CD_5CC0A59F2DE8",
  "this.IconButton_7B200C51_3AA0_A251_41CC_7E57609B3C93"
 ],
 "id": "Container_1B99BD00_16C4_0505_41A4_A3C2452B0288",
 "width": "25.849%",
 "verticalAlign": "middle",
 "right": "0%",
 "contentOpaque": false,
 "class": "Container",
 "layout": "horizontal",
 "minHeight": 1,
 "paddingLeft": 0,
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "scrollBarWidth": 10,
 "bottom": "0%",
 "shadow": false,
 "height": 90,
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "propagateClick": true,
 "overflow": "scroll",
 "data": {
  "name": "-button set container"
 },
 "backgroundOpacity": 0,
 "scrollBarColor": "#000000",
 "horizontalAlign": "right",
 "paddingRight": 30,
 "gap": 3
},
{
 "paddingBottom": 0,
 "children": [
  "this.Container_062A782F_1140_E20B_41AF_B3E5DE341773",
  "this.Container_062A9830_1140_E215_41A7_5F2BBE5C20E4"
 ],
 "id": "Container_062AB830_1140_E215_41AF_6C9D65345420",
 "left": "0%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "right": "0%",
 "contentOpaque": false,
 "class": "Container",
 "verticalAlign": "top",
 "layout": "absolute",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "0%",
 "scrollBarMargin": 2,
 "bottom": "0%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "shadow": false,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "click": "this.setComponentVisibility(this.Container_062AB830_1140_E215_41AF_6C9D65345420, false, 0, null, null, false)",
 "scrollBarOpacity": 0.5,
 "propagateClick": true,
 "overflow": "scroll",
 "data": {
  "name": "---INFO photo"
 },
 "backgroundOpacity": 0.6,
 "scrollBarColor": "#000000",
 "horizontalAlign": "left",
 "visible": false,
 "paddingRight": 0,
 "gap": 10,
 "creationPolicy": "inAdvance"
},
{
 "paddingBottom": 0,
 "children": [
  "this.Container_39A197B1_0C06_62AF_419A_D15E4DDD2528"
 ],
 "id": "Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15",
 "left": "0%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "right": "0%",
 "contentOpaque": false,
 "class": "Container",
 "verticalAlign": "top",
 "layout": "absolute",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "0%",
 "scrollBarMargin": 2,
 "bottom": "0%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "shadow": false,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "click": "this.setComponentVisibility(this.Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15, false, 0, null, null, false)",
 "scrollBarOpacity": 0.5,
 "propagateClick": true,
 "overflow": "scroll",
 "data": {
  "name": "---PANORAMA LIST"
 },
 "backgroundOpacity": 0.6,
 "scrollBarColor": "#000000",
 "horizontalAlign": "left",
 "visible": false,
 "paddingRight": 0,
 "gap": 10,
 "creationPolicy": "inAdvance"
},
{
 "paddingBottom": 0,
 "children": [
  "this.Container_221C1648_0C06_E5FD_4180_8A2E8B66315E",
  "this.Container_221B3648_0C06_E5FD_4199_FCE031AE003B"
 ],
 "id": "Container_221B1648_0C06_E5FD_417F_E6FCCCB4A6D7",
 "left": "0%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "right": "0%",
 "contentOpaque": false,
 "class": "Container",
 "verticalAlign": "top",
 "layout": "absolute",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "0%",
 "scrollBarMargin": 2,
 "bottom": "0%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "shadow": false,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "click": "this.setComponentVisibility(this.Container_221B1648_0C06_E5FD_417F_E6FCCCB4A6D7, false, 0, null, null, false)",
 "scrollBarOpacity": 0.5,
 "propagateClick": true,
 "overflow": "scroll",
 "data": {
  "name": "---LOCATION"
 },
 "backgroundOpacity": 0.6,
 "scrollBarColor": "#000000",
 "horizontalAlign": "left",
 "visible": false,
 "paddingRight": 0,
 "gap": 10,
 "creationPolicy": "inAdvance"
},
{
 "paddingBottom": 0,
 "children": [
  "this.Container_2F8A6686_0D4F_6B71_4174_A02FE43588D3"
 ],
 "id": "Container_2F8BB687_0D4F_6B7F_4190_9490D02FBC41",
 "left": "0%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "right": "0%",
 "contentOpaque": false,
 "class": "Container",
 "verticalAlign": "top",
 "layout": "absolute",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "0%",
 "scrollBarMargin": 2,
 "bottom": "0%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "shadow": false,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "click": "this.setComponentVisibility(this.Container_2F8BB687_0D4F_6B7F_4190_9490D02FBC41, false, 0, null, null, false)",
 "scrollBarOpacity": 0.5,
 "propagateClick": true,
 "overflow": "scroll",
 "data": {
  "name": "---FLOORPLAN"
 },
 "backgroundOpacity": 0.6,
 "scrollBarColor": "#000000",
 "horizontalAlign": "left",
 "visible": false,
 "paddingRight": 0,
 "gap": 10,
 "creationPolicy": "inAdvance"
},
{
 "paddingBottom": 0,
 "children": [
  "this.Container_2A193C4C_0D3B_DFF0_4161_A2CD128EF536"
 ],
 "id": "Container_2A1A5C4D_0D3B_DFF0_41A9_8FC811D03C8E",
 "left": "0%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "right": "0%",
 "contentOpaque": false,
 "class": "Container",
 "verticalAlign": "top",
 "layout": "absolute",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "0%",
 "scrollBarMargin": 2,
 "bottom": "0%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "shadow": false,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "click": "this.setComponentVisibility(this.Container_2A1A5C4D_0D3B_DFF0_41A9_8FC811D03C8E, false, 0, null, null, false)",
 "scrollBarOpacity": 0.5,
 "propagateClick": true,
 "overflow": "scroll",
 "data": {
  "name": "---PHOTOALBUM"
 },
 "backgroundOpacity": 0.6,
 "scrollBarColor": "#000000",
 "horizontalAlign": "left",
 "visible": false,
 "paddingRight": 0,
 "gap": 10,
 "creationPolicy": "inAdvance"
},
{
 "paddingBottom": 0,
 "children": [
  "this.Container_06C5DBA5_1140_A63F_41AD_1D83A33F1255",
  "this.Container_06C43BA5_1140_A63F_41A1_96DC8F4CAD2F"
 ],
 "id": "Container_06C41BA5_1140_A63F_41AE_B0CBD78DEFDC",
 "left": "0%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "right": "0%",
 "contentOpaque": false,
 "class": "Container",
 "verticalAlign": "top",
 "layout": "absolute",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "0%",
 "scrollBarMargin": 2,
 "bottom": "0%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "shadow": false,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "click": "this.setComponentVisibility(this.Container_06C41BA5_1140_A63F_41AE_B0CBD78DEFDC, false, 0, null, null, false)",
 "scrollBarOpacity": 0.5,
 "propagateClick": true,
 "overflow": "scroll",
 "data": {
  "name": "---REALTOR"
 },
 "backgroundOpacity": 0.6,
 "scrollBarColor": "#04A3E1",
 "horizontalAlign": "left",
 "visible": false,
 "paddingRight": 0,
 "gap": 10,
 "creationPolicy": "inAdvance"
},
{
 "paddingBottom": 0,
 "maxWidth": 105,
 "id": "IconButton_88D589EB_9542_84D4_41C5_25419BDAA4D8",
 "left": "1.65%",
 "maxHeight": 1137,
 "verticalAlign": "middle",
 "transparencyActive": false,
 "iconURL": "skin/IconButton_88D589EB_9542_84D4_41C5_25419BDAA4D8.png",
 "class": "IconButton",
 "width": 57,
 "minHeight": 1,
 "paddingLeft": 0,
 "bottom": "0.77%",
 "borderRadius": 0,
 "shadow": false,
 "height": 60.05,
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 1,
 "click": "this.openLink('https://www.instagram.com/nedf_studios/', '_blank')",
 "mode": "push",
 "propagateClick": false,
 "data": {
  "name": "IconButton27923"
 },
 "backgroundOpacity": 0,
 "horizontalAlign": "center",
 "paddingRight": 0,
 "cursor": "hand"
},
{
 "textDecoration": "none",
 "fontColor": "#FFFFFF",
 "paddingBottom": 0,
 "rollOverBackgroundColor": [
  "#CE6700"
 ],
 "pressedRollOverBackgroundColor": [
  "#CE6700"
 ],
 "id": "Button_4CF1FD24_5A86_3DF2_41B3_7CDBA2E3D44A",
 "width": 60,
 "backgroundColorRatios": [
  0
 ],
 "fontFamily": "Arial",
 "iconHeight": 30,
 "class": "Button",
 "verticalAlign": "middle",
 "shadowSpread": 1,
 "iconURL": "skin/Button_4CF1FD24_5A86_3DF2_41B3_7CDBA2E3D44A.png",
 "shadowColor": "#000000",
 "iconBeforeLabel": true,
 "layout": "horizontal",
 "minHeight": 1,
 "paddingLeft": 0,
 "pressedIconHeight": 30,
 "borderRadius": 0,
 "height": 60,
 "borderColor": "#000000",
 "pressedRollOverBackgroundColorRatios": [
  0
 ],
 "shadow": false,
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "backgroundColor": [
  "#F7931E"
 ],
 "fontSize": 12,
 "mode": "toggle",
 "propagateClick": false,
 "pressedIconWidth": 30,
 "fontStyle": "normal",
 "rollOverBackgroundOpacity": 1,
 "data": {
  "name": "Button Settings Fullscreen"
 },
 "backgroundOpacity": 1,
 "pressedIconURL": "skin/Button_4CF1FD24_5A86_3DF2_41B3_7CDBA2E3D44A_pressed.png",
 "shadowBlurRadius": 6,
 "horizontalAlign": "center",
 "paddingRight": 0,
 "fontWeight": "normal",
 "gap": 5,
 "iconWidth": 30,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "cursor": "hand"
},
{
 "textDecoration": "none",
 "fontColor": "#FFFFFF",
 "paddingBottom": 0,
 "rollOverIconWidth": 30,
 "pressedRollOverBackgroundColor": [
  "#CE6700"
 ],
 "id": "Button_4DE935B8_5A86_4CD2_41A9_D487E3DF3FBA",
 "width": 60,
 "backgroundColorRatios": [
  0
 ],
 "fontFamily": "Arial",
 "iconHeight": 30,
 "class": "Button",
 "verticalAlign": "middle",
 "rollOverIconHeight": 30,
 "shadowSpread": 1,
 "iconURL": "skin/Button_4DE935B8_5A86_4CD2_41A9_D487E3DF3FBA.png",
 "shadowColor": "#000000",
 "iconBeforeLabel": true,
 "layout": "horizontal",
 "rollOverBackgroundColor": [
  "#CE6700"
 ],
 "minHeight": 1,
 "paddingLeft": 0,
 "pressedIconHeight": 30,
 "borderRadius": 0,
 "height": 60,
 "borderColor": "#000000",
 "pressedRollOverBackgroundColorRatios": [
  0
 ],
 "shadow": false,
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "backgroundColor": [
  "#F7931E"
 ],
 "fontSize": 12,
 "mode": "toggle",
 "propagateClick": false,
 "pressedIconWidth": 30,
 "fontStyle": "normal",
 "rollOverBackgroundOpacity": 1,
 "data": {
  "name": "Button Settings HS"
 },
 "backgroundOpacity": 1,
 "pressedIconURL": "skin/Button_4DE935B8_5A86_4CD2_41A9_D487E3DF3FBA_pressed.png",
 "shadowBlurRadius": 6,
 "horizontalAlign": "center",
 "paddingRight": 0,
 "fontWeight": "normal",
 "gap": 5,
 "iconWidth": 30,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "cursor": "hand"
},
{
 "textDecoration": "none",
 "fontColor": "#FFFFFF",
 "paddingBottom": 0,
 "rollOverBackgroundColor": [
  "#CE6700"
 ],
 "id": "Button_4D1C404A_5A87_C3B6_41BC_63B811C40CD0",
 "width": 60,
 "backgroundColorRatios": [
  0
 ],
 "fontFamily": "Arial",
 "iconHeight": 30,
 "class": "Button",
 "verticalAlign": "middle",
 "shadowSpread": 1,
 "iconURL": "skin/Button_4D1C404A_5A87_C3B6_41BC_63B811C40CD0.png",
 "shadowColor": "#000000",
 "iconBeforeLabel": true,
 "layout": "horizontal",
 "minHeight": 1,
 "paddingLeft": 0,
 "borderRadius": 0,
 "height": 60,
 "borderColor": "#000000",
 "shadow": false,
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "backgroundColor": [
  "#F7931E"
 ],
 "fontSize": 12,
 "mode": "push",
 "propagateClick": false,
 "fontStyle": "normal",
 "rollOverBackgroundOpacity": 1,
 "data": {
  "name": "Button settings VR"
 },
 "backgroundOpacity": 1,
 "pressedIconURL": "skin/Button_4D1C404A_5A87_C3B6_41BC_63B811C40CD0_pressed.png",
 "shadowBlurRadius": 6,
 "horizontalAlign": "center",
 "paddingRight": 0,
 "fontWeight": "normal",
 "gap": 5,
 "iconWidth": 30,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "cursor": "hand"
},
{
 "textDecoration": "none",
 "paddingBottom": 0,
 "rollOverIconWidth": 30,
 "pressedRollOverBackgroundColor": [
  "#CE6700"
 ],
 "id": "Button_485BFF41_598E_3DB2_41A9_33F36E014467",
 "width": 60,
 "backgroundColorRatios": [
  0
 ],
 "fontColor": "#FFFFFF",
 "iconHeight": 30,
 "class": "Button",
 "verticalAlign": "middle",
 "rollOverIconHeight": 30,
 "shadowSpread": 1,
 "iconURL": "skin/Button_485BFF41_598E_3DB2_41A9_33F36E014467.png",
 "shadowColor": "#000000",
 "iconBeforeLabel": true,
 "layout": "horizontal",
 "rollOverBackgroundColor": [
  "#CE6700"
 ],
 "minHeight": 1,
 "paddingLeft": 0,
 "pressedIconHeight": 30,
 "fontFamily": "Arial",
 "borderRadius": 0,
 "height": 60,
 "borderColor": "#000000",
 "pressedRollOverBackgroundColorRatios": [
  0
 ],
 "shadow": false,
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "backgroundColor": [
  "#F7931E"
 ],
 "fontSize": 12,
 "mode": "toggle",
 "propagateClick": false,
 "pressedIconWidth": 30,
 "fontStyle": "normal",
 "rollOverBackgroundOpacity": 1,
 "data": {
  "name": "Button Settings Gyro"
 },
 "backgroundOpacity": 1,
 "pressedIconURL": "skin/Button_485BFF41_598E_3DB2_41A9_33F36E014467_pressed.png",
 "shadowBlurRadius": 6,
 "horizontalAlign": "center",
 "paddingRight": 0,
 "fontWeight": "normal",
 "gap": 5,
 "iconWidth": 30,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "cursor": "hand"
},
{
 "maps": [
  {
   "hfov": 6.19,
   "yaw": -175.57,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_1_HS_0_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -24.25
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_8AE20CF9_94C2_9CB5_41DA_447A56A48E7C",
   "pitch": -24.25,
   "yaw": -175.57,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 6.19,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8, this.camera_88A8706A_9542_83D4_41D5_0F56203670D7); this.mainPlayList.set('selectedIndex', 5)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_812CCEC4_94CE_9CDC_41D9_F09333805969",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 5.76,
   "yaw": 80.75,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_1_HS_1_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -32.06
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_8AE2DCF9_94C2_9CB5_41E2_0F0AAF483EB7",
   "pitch": -32.06,
   "yaw": 80.75,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 5.76,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B, this.camera_88A0405D_9542_83EC_41B9_FF6AEF3DB295); this.mainPlayList.set('selectedIndex', 0)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_829F3879_94C1_83B5_41C9_BA7E496A1202",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 6.5,
   "yaw": 89.09,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_1_HS_2_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -16.78
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_8AE29CF9_94C2_9CB7_41D2_C7057E60E93E",
   "pitch": -16.78,
   "yaw": 89.09,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 6.5,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_998C9026_94C1_835C_41C5_3766C9B48B36, this.camera_88AF4063_9542_83D4_41DF_DE1BCBDEC809); this.mainPlayList.set('selectedIndex', 7)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_825998EC_94C1_84AC_41E1_6CEA62BBD244",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 5.77,
   "yaw": 43.95,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_1_HS_1_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -31.89
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_89189CF8_94C2_9CB3_41CA_37F98DA2C779",
   "pitch": -31.89,
   "yaw": 43.95,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 5.77,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3, this.camera_8BFFEFB5_9542_9CBC_41C5_86066EE01E31); this.mainPlayList.set('selectedIndex', 2)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_877C407E_94C6_83AC_41D5_B482274054B6",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 5.7,
   "yaw": -39.84,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_1_HS_2_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -33.03
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_8919ACF9_94C2_9CB5_41E2_51C80E8DED98",
   "pitch": -33.03,
   "yaw": -39.84,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 5.7,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_99A51DC6_94C1_BCDC_41D9_075581943A10, this.camera_8BE5CFC6_9542_9CDF_41C6_E690B539F33B); this.mainPlayList.set('selectedIndex', 3)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_87998C3A_94C1_83B4_41C1_C50AB28A8778",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 6.41,
   "yaw": -60.95,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_1_HS_3_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -19.38
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_891E4CF9_94C2_9CB5_41CF_38569EC32783",
   "pitch": -19.38,
   "yaw": -60.95,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 6.41,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 4)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_876BA076_94C2_83BF_41D8_3AEE5D433F0C",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 6.54,
   "yaw": 11.67,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_1_HS_4_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -15.65
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_891E0CF9_94C2_9CB5_41C6_60F38C35A54E",
   "pitch": -15.65,
   "yaw": 11.67,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 6.54,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_87FF59EF_94C3_84AC_41D1_48BB5F739FAC",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 5.79,
   "yaw": 100.55,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_1_HS_0_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -31.54
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_8AE06CFA_94C2_9CB4_41E1_1BF54ED43AD4",
   "pitch": -31.54,
   "yaw": 100.55,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 5.79,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B, this.camera_8A0B4FFF_9542_9CAC_41DC_9A6B600C30D1); this.mainPlayList.set('selectedIndex', 0)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_839D9454_94C2_83FC_41C9_57CB3266F282",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 6.35,
   "yaw": -1.21,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_1_HS_1_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -20.77
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_8AE03CFF_94C2_9CAC_41D9_E1F031E8D7C9",
   "pitch": -20.77,
   "yaw": -1.21,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 6.35,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_99808419_94C1_8375_41BB_A78842FC52B0, this.camera_8A22B00D_9542_836D_41AF_074CF1AC4DD7); this.mainPlayList.set('selectedIndex', 8)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_83A724FF_94C2_8CAD_41D3_69A68F768466",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 6.47,
   "yaw": 91.69,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_1_HS_2_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -17.65
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_8AE0ACFF_94C2_9CAC_41D5_0B1BB01C789C",
   "pitch": -17.65,
   "yaw": 91.69,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 6.47,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798, this.camera_8A3F6006_9542_835C_41BE_BF8FEAA79FBC); this.mainPlayList.set('selectedIndex', 6)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_83465557_94C2_8DFD_41B5_58C85DC4E8FC",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 6.26,
   "yaw": -2.94,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_1_HS_0_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -22.86
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_891EDCF9_94C2_9CB5_41D5_ACCFDD73180F",
   "pitch": -22.86,
   "yaw": -2.94,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 6.26,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_87B94C84_94C1_8353_41CB_988C9C2E88A6",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 5.63,
   "yaw": -142.74,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_1_HS_1_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -33.97
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_891E8CF9_94C2_9CB5_41C0_34BA1F47D638",
   "pitch": -33.97,
   "yaw": -142.74,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 5.63,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A, this.camera_88D5F071_9542_83B5_41D6_8F886D145FC9); this.mainPlayList.set('selectedIndex', 1)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_8033B2E8_94DE_84D3_41D8_78F144B207B4",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 5.93,
   "yaw": -88.56,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_1_HS_2_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -29.28
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_891F2CF9_94C2_9CB5_41DB_BD2D84B29447",
   "pitch": -29.28,
   "yaw": -88.56,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 5.93,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_99A51DC6_94C1_BCDC_41D9_075581943A10, this.camera_88D8607D_9542_83AC_41DD_D3F4E61DC1EC); this.mainPlayList.set('selectedIndex', 3)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_809BF3F2_94DE_84B5_41E1_3D027B498EF4",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 6.5,
   "yaw": -88.38,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_1_HS_3_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -16.95
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_891FECF9_94C2_9CB5_41E1_4650FA40D9B9",
   "pitch": -16.95,
   "yaw": -88.38,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 6.5,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_999B61D9_94C1_84F4_41E0_DB63893925C9, this.camera_88DE4077_9542_83BD_41C7_77365B9C8C11); this.mainPlayList.set('selectedIndex', 4)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_82C26CDF_94DF_9CEC_41E1_82FBF164D03A",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 5.85,
   "yaw": 97.43,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_1_HS_0_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -30.5
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_8AE33CFA_94C2_9CB4_41E2_0D42E9F48651",
   "pitch": -30.5,
   "yaw": 97.43,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 5.85,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798, this.camera_8A6B102B_9542_8354_41B4_6F4FEB395B56); this.mainPlayList.set('selectedIndex', 6)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_82036525_94C2_8D5D_41C1_653705730B37",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 5.91,
   "yaw": -89.96,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_1_HS_1_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -29.46
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_8AE3CCFA_94C2_9CB4_41E2_8B1925EF9462",
   "pitch": -29.46,
   "yaw": -89.96,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 5.91,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_998C9026_94C1_835C_41C5_3766C9B48B36, this.camera_8A7B3026_9542_835F_41C1_F998EFB3A083); this.mainPlayList.set('selectedIndex', 7)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_83F273BD_94C2_84AD_41DB_B5A1714CB14A",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 6.16,
   "yaw": -1.39,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_1_HS_0_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -24.94
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_8AE30CFF_94C2_9CAC_41CD_3F1890DC4E15",
   "pitch": -24.94,
   "yaw": -1.39,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 6.16,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 2)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_83ABAF20_94C7_7D54_41D1_365D8C285231",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 6.49,
   "yaw": 15.63,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_1_HS_1_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -17.13
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_8AE3DCFF_94C2_9CAC_41D6_5FEBEE478637",
   "pitch": -17.13,
   "yaw": 15.63,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 6.49,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 1)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_8C5DB06C_94C7_83D3_41C5_B81F054B2194",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 6.36,
   "yaw": 176.96,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_1_HS_2_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -20.6
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_8AE06CFF_94C2_9CAC_41A5_26E95A79C417",
   "pitch": -20.6,
   "yaw": 176.96,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 6.36,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_998C9026_94C1_835C_41C5_3766C9B48B36, this.camera_8A492020_9542_8353_41B0_5B7BC927EEF2); this.mainPlayList.set('selectedIndex', 7)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_8DBAB40D_94C7_836D_41E1_D39221958DE6",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 6.44,
   "yaw": -1.21,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_1_HS_0_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -18.52
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_891CACF9_94C2_9CB5_41E1_82DBD35D7718",
   "pitch": -18.52,
   "yaw": -1.21,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 6.44,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8, this.camera_8A06DFF1_9542_9CB4_41B9_AFBD7D3BCAD9); this.mainPlayList.set('selectedIndex', 5)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_80201970_94C1_85B3_41D2_C7B44EB96B38",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 5.56,
   "yaw": 85.87,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_1_HS_1_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -35.1
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_891D7CF9_94C2_9CB5_41D1_F737C503A45C",
   "pitch": -35.1,
   "yaw": 85.87,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 5.56,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_99A51DC6_94C1_BCDC_41D9_075581943A10, this.camera_8A112FE1_9542_9CD4_41D4_51CDC08CDF3B); this.mainPlayList.set('selectedIndex', 3)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_81FD1CB8_94C1_7CB3_41DF_5007688FBA8B",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 6.5,
   "yaw": 91.74,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_1_HS_2_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -16.81
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_891D0CF9_94C2_9CB5_41CD_66C127C10080",
   "pitch": -16.81,
   "yaw": 91.74,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 6.5,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3, this.camera_8BEA5FD6_9542_9CFC_41DF_1064D2A43328); this.mainPlayList.set('selectedIndex', 2)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_81582AF6_94C2_84BC_41A1_307FAC1B535E",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 5.53,
   "yaw": 146.58,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_1_HS_0_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -35.53
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_891FACF9_94C2_9CB5_41DF_162B901E4E18",
   "pitch": -35.53,
   "yaw": 146.58,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 5.53,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A, this.camera_88C57083_9542_8355_41B2_6C4D94E72950); this.mainPlayList.set('selectedIndex', 1)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_80EBEC9A_94DE_8377_41D2_5FACAA741DD8",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 5.93,
   "yaw": 83.19,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_1_HS_1_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -29.28
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_891C4CF9_94C2_9CB5_41A1_1A35EE5968B8",
   "pitch": -29.28,
   "yaw": 83.19,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 5.93,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3, this.camera_88F7508F_9542_836C_41CC_DB10492139A3); this.mainPlayList.set('selectedIndex', 2)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_818D40EC_94DE_84AC_41BF_61FBB0095B9C",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 5.91,
   "yaw": -84.56,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_1_HS_2_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -29.46
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_891CECF9_94C2_9CB5_41D7_F5C5DEFD8C8D",
   "pitch": -29.46,
   "yaw": -84.56,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 5.91,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_999B61D9_94C1_84F4_41E0_DB63893925C9, this.camera_88CCE089_9542_8355_41E1_A25B9276E110); this.mainPlayList.set('selectedIndex', 4)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_820FFDA9_94C1_7D55_41D3_BB4B67839CD0",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 6.27,
   "yaw": 173.49,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_1_HS_0_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -22.68
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_891DACF9_94C2_9CB5_41D0_5B3402257786",
   "pitch": -22.68,
   "yaw": 173.49,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 6.27,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_999B61D9_94C1_84F4_41E0_DB63893925C9, this.camera_8A59901A_9542_8374_41D2_629643D3EA72); this.mainPlayList.set('selectedIndex', 4)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_816777CC_94CE_8CD3_41DE_E3A04D6822C5",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "maps": [
  {
   "hfov": 6.28,
   "yaw": -0.69,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "levels": [
     {
      "url": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_1_HS_1_0_0_map.gif",
      "width": 35,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -22.51
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "image": "this.AnimatedImageResource_8AE26CF9_94C2_9CB5_41DE_CA6D00F288D2",
   "pitch": -22.51,
   "yaw": -0.69,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 6.28,
   "distance": 100
  }
 ],
 "enabledInCardboard": true,
 "useHandCursor": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798, this.camera_8A576013_9542_8374_41CC_75EA1EB4EF0E); this.mainPlayList.set('selectedIndex', 6)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_81274DA2_94CF_7D57_41BE_4C8BABAF23CC",
 "data": {
  "label": "Circle Point 03b"
 }
},
{
 "paddingBottom": 0,
 "children": [
  "this.Button_4CC5476E_5ABB_CC4E_41D1_A04ABE17DA89"
 ],
 "id": "Container_0542AAAA_3AA3_A6F3_41B2_0E208ADBBBE1",
 "width": 1199,
 "verticalAlign": "middle",
 "right": "0%",
 "contentOpaque": false,
 "class": "Container",
 "layout": "horizontal",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "0%",
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "scrollBarWidth": 10,
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "height": 60,
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "propagateClick": true,
 "overflow": "scroll",
 "data": {
  "name": "-button set container"
 },
 "backgroundOpacity": 0,
 "scrollBarColor": "#000000",
 "horizontalAlign": "right",
 "paddingRight": 15,
 "gap": 3
},
{
 "paddingBottom": 0,
 "maxWidth": 724,
 "id": "Image_8F1BCC64_94C2_83D3_41DC_A3C21759624C",
 "left": "1.6%",
 "maxHeight": 1655,
 "verticalAlign": "middle",
 "class": "Image",
 "width": "3.22%",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "2.74%",
 "borderRadius": 0,
 "shadow": false,
 "height": "88.333%",
 "url": "skin/Image_8F1BCC64_94C2_83D3_41DC_A3C21759624C.png",
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 1,
 "propagateClick": false,
 "scaleMode": "fit_inside",
 "data": {
  "name": "Image24351"
 },
 "backgroundOpacity": 0,
 "horizontalAlign": "center",
 "paddingRight": 0
},
{
 "paddingBottom": 0,
 "maxWidth": 101,
 "id": "IconButton_7B212C50_3AA0_A1AF_41C5_F659ED22BD52",
 "maxHeight": 101,
 "verticalAlign": "middle",
 "transparencyActive": true,
 "iconURL": "skin/IconButton_7B212C50_3AA0_A1AF_41C5_F659ED22BD52.png",
 "class": "IconButton",
 "rollOverIconURL": "skin/IconButton_7B212C50_3AA0_A1AF_41C5_F659ED22BD52_rollover.png",
 "width": 44,
 "minHeight": 1,
 "paddingLeft": 0,
 "borderRadius": 0,
 "shadow": false,
 "height": 44,
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 1,
 "click": "this.setComponentVisibility(this.Container_062AB830_1140_E215_41AF_6C9D65345420, true, 0, null, null, false)",
 "mode": "push",
 "propagateClick": false,
 "data": {
  "name": "IconButton Info"
 },
 "backgroundOpacity": 0,
 "horizontalAlign": "center",
 "paddingRight": 0,
 "cursor": "hand"
},
{
 "paddingBottom": 0,
 "maxWidth": 101,
 "id": "IconButton_7B21DC51_3AA0_A251_41B1_CEAABC2475F8",
 "maxHeight": 101,
 "verticalAlign": "middle",
 "transparencyActive": true,
 "iconURL": "skin/IconButton_7B21DC51_3AA0_A251_41B1_CEAABC2475F8.png",
 "class": "IconButton",
 "rollOverIconURL": "skin/IconButton_7B21DC51_3AA0_A251_41B1_CEAABC2475F8_rollover.png",
 "width": 44,
 "minHeight": 1,
 "paddingLeft": 0,
 "borderRadius": 0,
 "shadow": false,
 "height": 44,
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 1,
 "click": "this.setComponentVisibility(this.Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15, true, 0, null, null, false)",
 "mode": "push",
 "propagateClick": false,
 "data": {
  "name": "IconButton Thumblist"
 },
 "backgroundOpacity": 0,
 "horizontalAlign": "center",
 "visible": false,
 "paddingRight": 0,
 "cursor": "hand"
},
{
 "paddingBottom": 0,
 "maxWidth": 101,
 "id": "IconButton_7B21CC51_3AA0_A251_41C9_1ABF5F74EDA0",
 "maxHeight": 101,
 "verticalAlign": "middle",
 "transparencyActive": true,
 "iconURL": "skin/IconButton_7B21CC51_3AA0_A251_41C9_1ABF5F74EDA0.png",
 "class": "IconButton",
 "rollOverIconURL": "skin/IconButton_7B21CC51_3AA0_A251_41C9_1ABF5F74EDA0_rollover.png",
 "width": 44,
 "minHeight": 1,
 "paddingLeft": 0,
 "borderRadius": 0,
 "shadow": false,
 "height": 44,
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 1,
 "click": "this.setComponentVisibility(this.Container_221B1648_0C06_E5FD_417F_E6FCCCB4A6D7, true, 0, null, null, false)",
 "mode": "push",
 "propagateClick": false,
 "data": {
  "name": "IconButton Location"
 },
 "backgroundOpacity": 0,
 "horizontalAlign": "center",
 "visible": false,
 "paddingRight": 0,
 "cursor": "hand"
},
{
 "paddingBottom": 0,
 "maxWidth": 101,
 "id": "IconButton_7B21FC51_3AA0_A251_41CC_46CDE74591EA",
 "maxHeight": 101,
 "verticalAlign": "middle",
 "transparencyActive": true,
 "iconURL": "skin/IconButton_7B21FC51_3AA0_A251_41CC_46CDE74591EA.png",
 "class": "IconButton",
 "rollOverIconURL": "skin/IconButton_7B21FC51_3AA0_A251_41CC_46CDE74591EA_rollover.png",
 "width": 44,
 "minHeight": 1,
 "paddingLeft": 0,
 "borderRadius": 0,
 "shadow": false,
 "height": 44,
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 1,
 "click": "this.setComponentVisibility(this.Container_2A1A5C4D_0D3B_DFF0_41A9_8FC811D03C8E, true, 0, null, null, false)",
 "mode": "push",
 "propagateClick": false,
 "data": {
  "name": "IconButton Photoalbum"
 },
 "backgroundOpacity": 0,
 "horizontalAlign": "center",
 "visible": false,
 "paddingRight": 0,
 "cursor": "hand"
},
{
 "paddingBottom": 0,
 "maxWidth": 101,
 "id": "IconButton_7B206C51_3AA0_A251_41A3_B3DB657BC52B",
 "maxHeight": 101,
 "verticalAlign": "middle",
 "transparencyActive": true,
 "iconURL": "skin/IconButton_7B206C51_3AA0_A251_41A3_B3DB657BC52B.png",
 "class": "IconButton",
 "rollOverIconURL": "skin/IconButton_7B206C51_3AA0_A251_41A3_B3DB657BC52B_rollover.png",
 "width": 44,
 "minHeight": 1,
 "paddingLeft": 0,
 "borderRadius": 0,
 "shadow": false,
 "height": 44,
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 1,
 "click": "this.setComponentVisibility(this.Container_2F8BB687_0D4F_6B7F_4190_9490D02FBC41, true, 0, null, null, false)",
 "mode": "push",
 "propagateClick": false,
 "data": {
  "name": "IconButton Floorplan"
 },
 "backgroundOpacity": 0,
 "horizontalAlign": "center",
 "visible": false,
 "paddingRight": 0,
 "cursor": "hand"
},
{
 "paddingBottom": 0,
 "maxWidth": 101,
 "id": "IconButton_7B201C51_3AA0_A251_41CD_5CC0A59F2DE8",
 "maxHeight": 101,
 "verticalAlign": "middle",
 "transparencyActive": true,
 "iconURL": "skin/IconButton_7B201C51_3AA0_A251_41CD_5CC0A59F2DE8.png",
 "class": "IconButton",
 "rollOverIconURL": "skin/IconButton_7B201C51_3AA0_A251_41CD_5CC0A59F2DE8_rollover.png",
 "width": 44,
 "minHeight": 1,
 "paddingLeft": 0,
 "borderRadius": 0,
 "shadow": false,
 "height": 44,
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 1,
 "pressedIconURL": "skin/IconButton_7B201C51_3AA0_A251_41CD_5CC0A59F2DE8_pressed.png",
 "click": "this.setComponentVisibility(this.Container_06C41BA5_1140_A63F_41AE_B0CBD78DEFDC, true, 0, null, null, false)",
 "mode": "push",
 "propagateClick": false,
 "data": {
  "name": "IconButton Realtor"
 },
 "backgroundOpacity": 0,
 "horizontalAlign": "center",
 "visible": false,
 "paddingRight": 0,
 "cursor": "hand"
},
{
 "paddingBottom": 0,
 "maxWidth": 101,
 "id": "IconButton_7B200C51_3AA0_A251_41CC_7E57609B3C93",
 "maxHeight": 101,
 "verticalAlign": "middle",
 "transparencyActive": true,
 "iconURL": "skin/IconButton_7B200C51_3AA0_A251_41CC_7E57609B3C93.png",
 "class": "IconButton",
 "rollOverIconURL": "skin/IconButton_7B200C51_3AA0_A251_41CC_7E57609B3C93_rollover.png",
 "width": 44,
 "minHeight": 1,
 "paddingLeft": 0,
 "borderRadius": 0,
 "shadow": false,
 "height": 44,
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 1,
 "mode": "push",
 "propagateClick": false,
 "data": {
  "name": "IconButton Video"
 },
 "backgroundOpacity": 0,
 "horizontalAlign": "center",
 "visible": false,
 "paddingRight": 0,
 "cursor": "hand"
},
{
 "paddingBottom": 0,
 "children": [
  "this.Container_062A682F_1140_E20B_41B0_3071FCBF3DC9",
  "this.Container_26D3A42C_3F86_BA30_419B_2C6BE84D2718",
  "this.Container_062A082F_1140_E20A_4193_DF1A4391DC79"
 ],
 "id": "Container_062A782F_1140_E20B_41AF_B3E5DE341773",
 "left": "15%",
 "shadowSpread": 1,
 "backgroundColorRatios": [
  0,
  1
 ],
 "right": "15%",
 "class": "Container",
 "verticalAlign": "top",
 "contentOpaque": false,
 "shadowColor": "#000000",
 "layout": "horizontal",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "10%",
 "scrollBarMargin": 2,
 "bottom": "10%",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "shadow": true,
 "shadowBlurRadius": 25,
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "shadowVerticalLength": 0,
 "shadowOpacity": 0.3,
 "scrollBarOpacity": 0.5,
 "propagateClick": false,
 "overflow": "scroll",
 "data": {
  "name": "Global"
 },
 "backgroundOpacity": 1,
 "scrollBarColor": "#000000",
 "horizontalAlign": "left",
 "paddingRight": 0,
 "gap": 0,
 "shadowHorizontalLength": 0
},
{
 "paddingBottom": 0,
 "children": [
  "this.IconButton_062A8830_1140_E215_419D_3439F16CCB3E"
 ],
 "id": "Container_062A9830_1140_E215_41A7_5F2BBE5C20E4",
 "left": "15%",
 "verticalAlign": "top",
 "right": "15%",
 "contentOpaque": false,
 "class": "Container",
 "layout": "vertical",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "10%",
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "scrollBarWidth": 10,
 "bottom": "80%",
 "shadow": false,
 "borderSize": 0,
 "paddingTop": 20,
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "propagateClick": false,
 "overflow": "visible",
 "data": {
  "name": "Container X global"
 },
 "backgroundOpacity": 0,
 "scrollBarColor": "#000000",
 "horizontalAlign": "right",
 "paddingRight": 20,
 "gap": 10
},
{
 "paddingBottom": 0,
 "children": [
  "this.Container_3A67552A_0C3A_67BD_4195_ECE46CCB34EA",
  "this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0"
 ],
 "id": "Container_39A197B1_0C06_62AF_419A_D15E4DDD2528",
 "left": "15%",
 "shadowSpread": 1,
 "backgroundColorRatios": [
  0,
  1
 ],
 "right": "15%",
 "class": "Container",
 "verticalAlign": "top",
 "contentOpaque": false,
 "shadowColor": "#000000",
 "layout": "absolute",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "10%",
 "scrollBarMargin": 2,
 "bottom": "10%",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "shadow": true,
 "shadowBlurRadius": 25,
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "shadowVerticalLength": 0,
 "shadowOpacity": 0.3,
 "scrollBarOpacity": 0.5,
 "propagateClick": false,
 "overflow": "visible",
 "data": {
  "name": "Global"
 },
 "backgroundOpacity": 1,
 "scrollBarColor": "#000000",
 "horizontalAlign": "center",
 "paddingRight": 0,
 "gap": 10,
 "shadowHorizontalLength": 0
},
{
 "paddingBottom": 0,
 "children": [
  "this.WebFrame_22F9EEFF_0C1A_2293_4165_411D4444EFEA"
 ],
 "id": "Container_221C1648_0C06_E5FD_4180_8A2E8B66315E",
 "left": "15%",
 "shadowSpread": 1,
 "backgroundColorRatios": [
  0,
  1
 ],
 "right": "15%",
 "class": "Container",
 "verticalAlign": "top",
 "contentOpaque": false,
 "shadowColor": "#000000",
 "layout": "horizontal",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "10%",
 "scrollBarMargin": 2,
 "bottom": "10%",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "shadow": true,
 "shadowBlurRadius": 25,
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "shadowVerticalLength": 0,
 "shadowOpacity": 0.3,
 "scrollBarOpacity": 0.5,
 "propagateClick": false,
 "overflow": "scroll",
 "data": {
  "name": "Global"
 },
 "backgroundOpacity": 1,
 "scrollBarColor": "#000000",
 "horizontalAlign": "left",
 "paddingRight": 0,
 "gap": 10,
 "shadowHorizontalLength": 0
},
{
 "paddingBottom": 0,
 "children": [
  "this.IconButton_221B2648_0C06_E5FD_41A6_F9E27CDB95AF"
 ],
 "id": "Container_221B3648_0C06_E5FD_4199_FCE031AE003B",
 "left": "15%",
 "verticalAlign": "top",
 "right": "15%",
 "contentOpaque": false,
 "class": "Container",
 "layout": "vertical",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "10%",
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "scrollBarWidth": 10,
 "bottom": "80%",
 "shadow": false,
 "borderSize": 0,
 "paddingTop": 20,
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "propagateClick": false,
 "overflow": "visible",
 "data": {
  "name": "Container X global"
 },
 "backgroundOpacity": 0,
 "scrollBarColor": "#000000",
 "horizontalAlign": "right",
 "paddingRight": 20,
 "gap": 10
},
{
 "paddingBottom": 0,
 "children": [
  "this.MapViewer",
  "this.Container_2F8A7686_0D4F_6B71_41A9_1A894413085C"
 ],
 "id": "Container_2F8A6686_0D4F_6B71_4174_A02FE43588D3",
 "left": "15%",
 "shadowSpread": 1,
 "backgroundColorRatios": [
  0,
  1
 ],
 "right": "15%",
 "class": "Container",
 "verticalAlign": "top",
 "contentOpaque": false,
 "shadowColor": "#000000",
 "layout": "absolute",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "10%",
 "scrollBarMargin": 2,
 "bottom": "10%",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "shadow": true,
 "shadowBlurRadius": 25,
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "shadowVerticalLength": 0,
 "shadowOpacity": 0.3,
 "scrollBarOpacity": 0.5,
 "propagateClick": false,
 "overflow": "visible",
 "data": {
  "name": "Global"
 },
 "backgroundOpacity": 1,
 "scrollBarColor": "#000000",
 "horizontalAlign": "center",
 "paddingRight": 0,
 "gap": 10,
 "shadowHorizontalLength": 0
},
{
 "paddingBottom": 0,
 "children": [
  "this.Container_2A19EC4C_0D3B_DFF0_414D_37145C22C5BC"
 ],
 "id": "Container_2A193C4C_0D3B_DFF0_4161_A2CD128EF536",
 "left": "15%",
 "shadowSpread": 1,
 "backgroundColorRatios": [
  0,
  1
 ],
 "right": "15%",
 "class": "Container",
 "verticalAlign": "top",
 "contentOpaque": false,
 "shadowColor": "#000000",
 "layout": "vertical",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "10%",
 "scrollBarMargin": 2,
 "bottom": "10%",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "shadow": true,
 "shadowBlurRadius": 25,
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "shadowVerticalLength": 0,
 "shadowOpacity": 0.3,
 "scrollBarOpacity": 0.5,
 "propagateClick": false,
 "overflow": "visible",
 "data": {
  "name": "Global"
 },
 "backgroundOpacity": 1,
 "scrollBarColor": "#000000",
 "horizontalAlign": "center",
 "paddingRight": 0,
 "gap": 10,
 "shadowHorizontalLength": 0
},
{
 "paddingBottom": 0,
 "children": [
  "this.Container_06C5ABA5_1140_A63F_41A9_850CF958D0DB",
  "this.Container_27875147_3F82_7A70_41CC_C0FFBB32BEFD",
  "this.Container_06C58BA5_1140_A63F_419D_EC83F94F8C54"
 ],
 "id": "Container_06C5DBA5_1140_A63F_41AD_1D83A33F1255",
 "left": "15%",
 "shadowSpread": 1,
 "backgroundColorRatios": [
  0,
  1
 ],
 "right": "15%",
 "class": "Container",
 "verticalAlign": "top",
 "contentOpaque": false,
 "shadowColor": "#000000",
 "layout": "horizontal",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "10%",
 "scrollBarMargin": 2,
 "bottom": "10%",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "shadow": true,
 "shadowBlurRadius": 25,
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "shadowVerticalLength": 0,
 "shadowOpacity": 0.3,
 "scrollBarOpacity": 0.5,
 "propagateClick": false,
 "overflow": "scroll",
 "data": {
  "name": "Global"
 },
 "backgroundOpacity": 1,
 "scrollBarColor": "#000000",
 "horizontalAlign": "left",
 "paddingRight": 0,
 "gap": 0,
 "shadowHorizontalLength": 0
},
{
 "paddingBottom": 0,
 "children": [
  "this.IconButton_06C40BA5_1140_A63F_41AC_FA560325FD81"
 ],
 "id": "Container_06C43BA5_1140_A63F_41A1_96DC8F4CAD2F",
 "left": "15%",
 "verticalAlign": "top",
 "right": "15%",
 "contentOpaque": false,
 "class": "Container",
 "layout": "vertical",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "10%",
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "scrollBarWidth": 10,
 "bottom": "80%",
 "shadow": false,
 "borderSize": 0,
 "paddingTop": 20,
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "propagateClick": false,
 "overflow": "visible",
 "data": {
  "name": "Container X global"
 },
 "backgroundOpacity": 0,
 "scrollBarColor": "#000000",
 "horizontalAlign": "right",
 "paddingRight": 20,
 "gap": 10
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_1_HS_0_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_8AE20CF9_94C2_9CB5_41DA_447A56A48E7C",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_1_HS_1_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_8AE2DCF9_94C2_9CB5_41E2_0F0AAF483EB7",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_9996E8D4_94C1_84F3_41B5_1B2813C22798_1_HS_2_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_8AE29CF9_94C2_9CB7_41D2_C7057E60E93E",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_1_HS_1_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_89189CF8_94C2_9CB3_41CA_37F98DA2C779",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_1_HS_2_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_8919ACF9_94C2_9CB5_41E2_51C80E8DED98",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_1_HS_3_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_891E4CF9_94C2_9CB5_41CF_38569EC32783",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_996F75C6_94C1_8CDF_41D9_BEBDD9EEDF1A_1_HS_4_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_891E0CF9_94C2_9CB5_41C6_60F38C35A54E",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_1_HS_0_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_8AE06CFA_94C2_9CB4_41E1_1BF54ED43AD4",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_1_HS_1_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_8AE03CFF_94C2_9CAC_41D9_E1F031E8D7C9",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_998C9026_94C1_835C_41C5_3766C9B48B36_1_HS_2_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_8AE0ACFF_94C2_9CAC_41D5_0B1BB01C789C",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_1_HS_0_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_891EDCF9_94C2_9CB5_41D5_ACCFDD73180F",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_1_HS_1_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_891E8CF9_94C2_9CB5_41C0_34BA1F47D638",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_1_HS_2_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_891F2CF9_94C2_9CB5_41DB_BD2D84B29447",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_99A849BD_94C1_84AD_41E2_1B36A4BBE0F3_1_HS_3_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_891FECF9_94C2_9CB5_41E1_4650FA40D9B9",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_1_HS_0_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_8AE33CFA_94C2_9CB4_41E2_0D42E9F48651",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_998BAC79_94C1_83B5_41D8_2D2AC6FDB18B_1_HS_1_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_8AE3CCFA_94C2_9CB4_41E2_8B1925EF9462",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_1_HS_0_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_8AE30CFF_94C2_9CAC_41CD_3F1890DC4E15",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_1_HS_1_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_8AE3DCFF_94C2_9CAC_41D6_5FEBEE478637",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_99808419_94C1_8375_41BB_A78842FC52B0_1_HS_2_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_8AE06CFF_94C2_9CAC_41A5_26E95A79C417",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_1_HS_0_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_891CACF9_94C2_9CB5_41E1_82DBD35D7718",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_1_HS_1_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_891D7CF9_94C2_9CB5_41D1_F737C503A45C",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_999B61D9_94C1_84F4_41E0_DB63893925C9_1_HS_2_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_891D0CF9_94C2_9CB5_41CD_66C127C10080",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_1_HS_0_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_891FACF9_94C2_9CB5_41DF_162B901E4E18",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_1_HS_1_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_891C4CF9_94C2_9CB5_41A1_1A35EE5968B8",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_99A51DC6_94C1_BCDC_41D9_075581943A10_1_HS_2_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_891CECF9_94C2_9CB5_41D7_F5C5DEFD8C8D",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_1_HS_0_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_891DACF9_94C2_9CB5_41D0_5B3402257786",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "levels": [
  {
   "url": "media/panorama_99903568_94C1_8DD3_41DA_63B8C19F7DB8_1_HS_1_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 540
  }
 ],
 "id": "AnimatedImageResource_8AE26CF9_94C2_9CB5_41DE_CA6D00F288D2",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41
},
{
 "textDecoration": "none",
 "fontColor": "#FFFFFF",
 "paddingBottom": 0,
 "rollOverBackgroundColor": [
  "#CE6700"
 ],
 "id": "Button_4CC5476E_5ABB_CC4E_41D1_A04ABE17DA89",
 "width": 60,
 "verticalAlign": "middle",
 "fontFamily": "Arial",
 "iconHeight": 17,
 "class": "Button",
 "backgroundColorRatios": [
  0
 ],
 "shadowSpread": 1,
 "iconURL": "skin/Button_4CC5476E_5ABB_CC4E_41D1_A04ABE17DA89.png",
 "shadowColor": "#000000",
 "iconBeforeLabel": true,
 "layout": "horizontal",
 "minHeight": 1,
 "paddingLeft": 0,
 "borderRadius": 0,
 "borderColor": "#000000",
 "shadow": false,
 "height": 60,
 "borderSize": 0,
 "paddingTop": 0,
 "backgroundColor": [
  "#F7931E"
 ],
 "fontSize": 12,
 "backgroundColorDirection": "vertical",
 "minWidth": 1,
 "mode": "toggle",
 "propagateClick": false,
 "click": "if(!this.Container_0A760F11_3BA1_BFAE_41CD_32268FCAF8B4.get('visible')){ this.setComponentVisibility(this.Container_0A760F11_3BA1_BFAE_41CD_32268FCAF8B4, true, 0, null, null, false) } else { this.setComponentVisibility(this.Container_0A760F11_3BA1_BFAE_41CD_32268FCAF8B4, false, 0, null, null, false) }",
 "fontStyle": "normal",
 "rollOverBackgroundOpacity": 0,
 "data": {
  "name": "Button Settings"
 },
 "backgroundOpacity": 0,
 "pressedIconURL": "skin/Button_4CC5476E_5ABB_CC4E_41D1_A04ABE17DA89_pressed.png",
 "shadowBlurRadius": 6,
 "horizontalAlign": "center",
 "paddingRight": 0,
 "fontWeight": "normal",
 "gap": 5,
 "iconWidth": 17,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "cursor": "hand"
},
{
 "paddingBottom": 0,
 "children": [
  "this.Image_062A182F_1140_E20B_41B0_9CB8FFD6AA5A"
 ],
 "id": "Container_062A682F_1140_E20B_41B0_3071FCBF3DC9",
 "width": "85%",
 "backgroundColorRatios": [
  0
 ],
 "contentOpaque": false,
 "class": "Container",
 "verticalAlign": "middle",
 "minHeight": 1,
 "paddingLeft": 0,
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "scrollBarWidth": 10,
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "backgroundColor": [
  "#000000"
 ],
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "height": "100%",
 "scrollBarVisible": "rollOver",
 "propagateClick": false,
 "layout": "absolute",
 "overflow": "scroll",
 "data": {
  "name": "-left"
 },
 "backgroundOpacity": 1,
 "scrollBarColor": "#000000",
 "horizontalAlign": "center",
 "paddingRight": 0,
 "gap": 10
},
{
 "paddingBottom": 0,
 "id": "Container_26D3A42C_3F86_BA30_419B_2C6BE84D2718",
 "width": 8,
 "backgroundColorRatios": [
  0
 ],
 "contentOpaque": false,
 "class": "Container",
 "verticalAlign": "top",
 "layout": "absolute",
 "minHeight": 1,
 "paddingLeft": 0,
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "scrollBarWidth": 10,
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "backgroundColor": [
  "#F7931E"
 ],
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "height": "100%",
 "scrollBarVisible": "rollOver",
 "propagateClick": false,
 "overflow": "scroll",
 "data": {
  "name": "orange line"
 },
 "backgroundOpacity": 1,
 "scrollBarColor": "#000000",
 "horizontalAlign": "left",
 "paddingRight": 0,
 "gap": 10
},
{
 "paddingBottom": 20,
 "children": [
  "this.Container_062A3830_1140_E215_4195_1698933FE51C",
  "this.Container_062A2830_1140_E215_41AA_EB25B7BD381C",
  "this.Container_062AE830_1140_E215_4180_196ED689F4BD"
 ],
 "id": "Container_062A082F_1140_E20A_4193_DF1A4391DC79",
 "width": "50%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "contentOpaque": false,
 "class": "Container",
 "verticalAlign": "top",
 "minHeight": 1,
 "paddingLeft": 50,
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "scrollBarWidth": 10,
 "scrollBarOpacity": 0.51,
 "shadow": false,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 20,
 "minWidth": 460,
 "height": "100%",
 "scrollBarVisible": "rollOver",
 "propagateClick": false,
 "layout": "vertical",
 "overflow": "visible",
 "data": {
  "name": "-right"
 },
 "backgroundOpacity": 1,
 "scrollBarColor": "#0069A3",
 "horizontalAlign": "left",
 "paddingRight": 50,
 "gap": 0
},
{
 "paddingBottom": 0,
 "maxWidth": 60,
 "id": "IconButton_062A8830_1140_E215_419D_3439F16CCB3E",
 "maxHeight": 60,
 "verticalAlign": "middle",
 "transparencyActive": false,
 "iconURL": "skin/IconButton_062A8830_1140_E215_419D_3439F16CCB3E.jpg",
 "class": "IconButton",
 "rollOverIconURL": "skin/IconButton_062A8830_1140_E215_419D_3439F16CCB3E_rollover.jpg",
 "width": "25%",
 "minHeight": 50,
 "paddingLeft": 0,
 "borderRadius": 0,
 "shadow": false,
 "height": "75%",
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 50,
 "pressedIconURL": "skin/IconButton_062A8830_1140_E215_419D_3439F16CCB3E_pressed.jpg",
 "click": "this.setComponentVisibility(this.Container_062AB830_1140_E215_41AF_6C9D65345420, false, 0, null, null, false)",
 "mode": "push",
 "propagateClick": false,
 "data": {
  "name": "X"
 },
 "backgroundOpacity": 0,
 "horizontalAlign": "center",
 "paddingRight": 0,
 "cursor": "hand"
},
{
 "paddingBottom": 0,
 "children": [
  "this.IconButton_38922473_0C06_2593_4199_C585853A1AB3"
 ],
 "id": "Container_3A67552A_0C3A_67BD_4195_ECE46CCB34EA",
 "width": "100%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "contentOpaque": false,
 "class": "Container",
 "verticalAlign": "top",
 "minHeight": 1,
 "paddingLeft": 0,
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "height": 140,
 "scrollBarWidth": 10,
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "layout": "absolute",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarVisible": "rollOver",
 "propagateClick": false,
 "overflow": "scroll",
 "data": {
  "name": "header"
 },
 "backgroundOpacity": 0.3,
 "scrollBarColor": "#000000",
 "horizontalAlign": "left",
 "paddingRight": 0,
 "gap": 10
},
{
 "paddingBottom": 70,
 "id": "ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0",
 "left": 0,
 "width": "100%",
 "verticalAlign": "middle",
 "itemThumbnailScaleMode": "fit_outside",
 "selectedItemThumbnailShadowVerticalLength": 0,
 "itemThumbnailWidth": 220,
 "class": "ThumbnailGrid",
 "itemPaddingLeft": 3,
 "itemMaxWidth": 1000,
 "rollOverItemThumbnailShadowBlurRadius": 0,
 "paddingLeft": 70,
 "itemPaddingRight": 3,
 "itemBackgroundColor": [],
 "itemThumbnailOpacity": 1,
 "selectedItemLabelFontColor": "#F7931E",
 "scrollBarWidth": 10,
 "scrollBarOpacity": 0.5,
 "itemLabelPosition": "bottom",
 "borderSize": 0,
 "itemPaddingTop": 3,
 "rollOverItemThumbnailShadow": true,
 "height": "92%",
 "scrollBarVisible": "rollOver",
 "itemThumbnailShadow": false,
 "selectedItemThumbnailShadowBlurRadius": 16,
 "selectedItemThumbnailShadow": true,
 "itemLabelGap": 7,
 "itemBackgroundColorRatios": [],
 "itemLabelFontColor": "#666666",
 "itemOpacity": 1,
 "paddingRight": 70,
 "itemBackgroundColorDirection": "vertical",
 "itemThumbnailBorderRadius": 0,
 "itemMode": "normal",
 "itemLabelFontWeight": "normal",
 "rollOverItemLabelFontColor": "#F7931E",
 "playList": "this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist",
 "itemMinHeight": 50,
 "itemHorizontalAlign": "center",
 "selectedItemLabelFontWeight": "bold",
 "itemMaxHeight": 1000,
 "itemMinWidth": 50,
 "rollOverItemThumbnailShadowHorizontalLength": 8,
 "itemBackgroundOpacity": 0,
 "itemWidth": 220,
 "minHeight": 1,
 "borderRadius": 5,
 "itemPaddingBottom": 3,
 "scrollBarMargin": 2,
 "shadow": false,
 "paddingTop": 10,
 "minWidth": 1,
 "bottom": -0.2,
 "itemLabelTextDecoration": "none",
 "itemLabelFontFamily": "Montserrat",
 "rollOverItemThumbnailShadowColor": "#F7931E",
 "itemLabelFontSize": 13,
 "propagateClick": false,
 "selectedItemThumbnailShadowHorizontalLength": 0,
 "itemHeight": 160,
 "itemThumbnailHeight": 125,
 "itemBorderRadius": 0,
 "rollOverItemThumbnailShadowVerticalLength": 0,
 "itemLabelFontStyle": "normal",
 "data": {
  "name": "ThumbnailList"
 },
 "backgroundOpacity": 0,
 "scrollBarColor": "#F7931E",
 "horizontalAlign": "center",
 "itemLabelHorizontalAlign": "center",
 "gap": 26,
 "itemVerticalAlign": "top"
},
{
 "paddingBottom": 0,
 "id": "WebFrame_22F9EEFF_0C1A_2293_4165_411D4444EFEA",
 "width": "100%",
 "backgroundColorRatios": [
  0
 ],
 "class": "WebFrame",
 "scrollEnabled": true,
 "minHeight": 1,
 "paddingLeft": 0,
 "borderRadius": 0,
 "shadow": false,
 "backgroundColor": [
  "#FFFFFF"
 ],
 "url": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14377.55330038866!2d-73.99492968084243!3d40.75084469078082!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9f775f259%3A0x999668d0d7c3fd7d!2s400+5th+Ave%2C+New+York%2C+NY+10018!5e0!3m2!1ses!2sus!4v1467271743182\" width=\"600\" height=\"450\" frameborder=\"0\" style=\"border:0\" allowfullscreen>",
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "height": "100%",
 "insetBorder": false,
 "propagateClick": false,
 "data": {
  "name": "WebFrame48191"
 },
 "backgroundOpacity": 1,
 "paddingRight": 0
},
{
 "paddingBottom": 0,
 "maxWidth": 60,
 "id": "IconButton_221B2648_0C06_E5FD_41A6_F9E27CDB95AF",
 "maxHeight": 60,
 "verticalAlign": "middle",
 "transparencyActive": false,
 "iconURL": "skin/IconButton_221B2648_0C06_E5FD_41A6_F9E27CDB95AF.jpg",
 "class": "IconButton",
 "rollOverIconURL": "skin/IconButton_221B2648_0C06_E5FD_41A6_F9E27CDB95AF_rollover.jpg",
 "width": "25%",
 "minHeight": 50,
 "paddingLeft": 0,
 "borderRadius": 0,
 "shadow": false,
 "height": "75%",
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 50,
 "pressedIconURL": "skin/IconButton_221B2648_0C06_E5FD_41A6_F9E27CDB95AF_pressed.jpg",
 "click": "this.setComponentVisibility(this.Container_221B1648_0C06_E5FD_417F_E6FCCCB4A6D7, false, 0, null, null, false)",
 "mode": "push",
 "propagateClick": false,
 "data": {
  "name": "X"
 },
 "backgroundOpacity": 0,
 "horizontalAlign": "center",
 "paddingRight": 0,
 "cursor": "hand"
},
{
 "toolTipShadowVerticalLength": 0,
 "paddingBottom": 0,
 "transitionDuration": 500,
 "id": "MapViewer",
 "toolTipBackgroundColor": "#F6F6F6",
 "playbackBarBorderRadius": 0,
 "toolTipFontWeight": "normal",
 "playbackBarHeadBorderRadius": 0,
 "width": "100%",
 "class": "ViewerArea",
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadBorderColor": "#000000",
 "playbackBarHeadBorderSize": 0,
 "progressRight": 0,
 "progressOpacity": 1,
 "vrPointerSelectionColor": "#FF6600",
 "paddingLeft": 0,
 "transitionMode": "blending",
 "progressBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowColor": "#000000",
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "progressBackgroundColorDirection": "vertical",
 "toolTipFontStyle": "normal",
 "borderSize": 0,
 "progressBackgroundColorRatios": [
  0.01
 ],
 "height": "100%",
 "firstTransitionDuration": 0,
 "vrPointerSelectionTime": 2000,
 "toolTipShadowOpacity": 1,
 "playbackBarHeadShadow": true,
 "progressBottom": 2,
 "progressBackgroundOpacity": 1,
 "playbackBarProgressBorderColor": "#000000",
 "toolTipBorderRadius": 3,
 "playbackBarBottom": 0,
 "playbackBarOpacity": 1,
 "progressHeight": 10,
 "toolTipTextShadowBlurRadius": 3,
 "playbackBarLeft": 0,
 "progressBorderColor": "#FFFFFF",
 "paddingRight": 0,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "toolTipShadowColor": "#333333",
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "progressBarOpacity": 1,
 "playbackBarHeadHeight": 15,
 "toolTipDisplayTime": 2000,
 "toolTipBorderColor": "#767676",
 "toolTipPaddingTop": 4,
 "toolTipShadowBlurRadius": 3,
 "vrPointerColor": "#FFFFFF",
 "toolTipTextShadowOpacity": 0,
 "toolTipShadowSpread": 0,
 "progressBorderSize": 0,
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "toolTipPaddingLeft": 6,
 "progressLeft": 0,
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "playbackBarProgressOpacity": 1,
 "toolTipPaddingBottom": 4,
 "playbackBarBorderSize": 0,
 "progressBorderRadius": 0,
 "playbackBarBackgroundOpacity": 1,
 "toolTipShadowHorizontalLength": 0,
 "playbackBarHeight": 10,
 "playbackBarHeadShadowOpacity": 0.7,
 "playbackBarBackgroundColorDirection": "vertical",
 "playbackBarHeadWidth": 6,
 "minHeight": 1,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "borderRadius": 0,
 "toolTipFontColor": "#606060",
 "progressBarBorderColor": "#0066FF",
 "playbackBarBorderColor": "#FFFFFF",
 "shadow": false,
 "playbackBarProgressBorderSize": 0,
 "displayTooltipInTouchScreens": true,
 "paddingTop": 0,
 "minWidth": 1,
 "playbackBarHeadShadowHorizontalLength": 0,
 "progressBarBackgroundColorRatios": [
  0
 ],
 "toolTipBorderSize": 1,
 "progressBarBorderSize": 0,
 "propagateClick": false,
 "playbackBarRight": 0,
 "playbackBarHeadOpacity": 1,
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "toolTipFontFamily": "Arial",
 "toolTipOpacity": 1,
 "toolTipFontSize": 12,
 "playbackBarProgressBorderRadius": 0,
 "data": {
  "name": "Floor Plan"
 },
 "progressBarBorderRadius": 0,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "playbackBarHeadShadowBlurRadius": 3,
 "playbackBarHeadShadowColor": "#000000",
 "toolTipPaddingRight": 6,
 "playbackBarHeadShadowVerticalLength": 0
},
{
 "paddingBottom": 0,
 "children": [
  "this.IconButton_2F8A5686_0D4F_6B71_41A1_13CF877A165E"
 ],
 "id": "Container_2F8A7686_0D4F_6B71_41A9_1A894413085C",
 "width": "100%",
 "verticalAlign": "top",
 "contentOpaque": false,
 "class": "Container",
 "layout": "absolute",
 "scrollBarWidth": 10,
 "scrollBarMargin": 2,
 "paddingLeft": 0,
 "minHeight": 1,
 "borderRadius": 0,
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "height": 140,
 "borderSize": 0,
 "paddingTop": 0,
 "scrollBarVisible": "rollOver",
 "minWidth": 1,
 "propagateClick": false,
 "overflow": "scroll",
 "data": {
  "name": "header"
 },
 "backgroundOpacity": 0,
 "scrollBarColor": "#000000",
 "horizontalAlign": "left",
 "paddingRight": 0,
 "gap": 10
},
{
 "paddingBottom": 0,
 "children": [
  "this.ViewerAreaLabeled_2A198C4C_0D3B_DFF0_419F_C9A785406D9C",
  "this.IconButton_2A19BC4C_0D3B_DFF0_419F_D0DCB12FF482",
  "this.IconButton_2A19AC4C_0D3B_DFF0_4181_A2C230C2E510",
  "this.IconButton_2A19CC4C_0D3B_DFF0_41AA_D2AC34177CF1"
 ],
 "id": "Container_2A19EC4C_0D3B_DFF0_414D_37145C22C5BC",
 "width": "100%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "contentOpaque": false,
 "class": "Container",
 "verticalAlign": "top",
 "minHeight": 1,
 "paddingLeft": 0,
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "scrollBarWidth": 10,
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "height": "100%",
 "scrollBarVisible": "rollOver",
 "propagateClick": false,
 "layout": "absolute",
 "overflow": "visible",
 "data": {
  "name": "Container photo"
 },
 "backgroundOpacity": 0.3,
 "scrollBarColor": "#000000",
 "horizontalAlign": "left",
 "paddingRight": 0,
 "gap": 10
},
{
 "paddingBottom": 0,
 "children": [
  "this.Image_06C5BBA5_1140_A63F_41A7_E6D01D4CC397"
 ],
 "id": "Container_06C5ABA5_1140_A63F_41A9_850CF958D0DB",
 "width": "55%",
 "backgroundColorRatios": [
  0
 ],
 "contentOpaque": false,
 "class": "Container",
 "verticalAlign": "middle",
 "minHeight": 1,
 "paddingLeft": 0,
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "scrollBarWidth": 10,
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "backgroundColor": [
  "#000000"
 ],
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "height": "100%",
 "scrollBarVisible": "rollOver",
 "propagateClick": false,
 "layout": "absolute",
 "overflow": "scroll",
 "data": {
  "name": "-left"
 },
 "backgroundOpacity": 1,
 "scrollBarColor": "#000000",
 "horizontalAlign": "center",
 "paddingRight": 0,
 "gap": 10
},
{
 "paddingBottom": 0,
 "id": "Container_27875147_3F82_7A70_41CC_C0FFBB32BEFD",
 "width": 8,
 "backgroundColorRatios": [
  0
 ],
 "contentOpaque": false,
 "class": "Container",
 "verticalAlign": "top",
 "layout": "absolute",
 "minHeight": 1,
 "paddingLeft": 0,
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "scrollBarWidth": 10,
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "backgroundColor": [
  "#F7931E"
 ],
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "height": "100%",
 "scrollBarVisible": "rollOver",
 "propagateClick": false,
 "overflow": "scroll",
 "data": {
  "name": "orange line"
 },
 "backgroundOpacity": 1,
 "scrollBarColor": "#000000",
 "horizontalAlign": "left",
 "paddingRight": 0,
 "gap": 10
},
{
 "paddingBottom": 20,
 "children": [
  "this.Container_06C59BA5_1140_A63F_41B1_4B41E3B7D98D",
  "this.Container_06C46BA5_1140_A63F_4151_B5A20B4EA86A",
  "this.Container_06C42BA5_1140_A63F_4195_037A0687532F"
 ],
 "id": "Container_06C58BA5_1140_A63F_419D_EC83F94F8C54",
 "width": "45%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "contentOpaque": false,
 "class": "Container",
 "verticalAlign": "top",
 "minHeight": 1,
 "paddingLeft": 60,
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "scrollBarWidth": 10,
 "scrollBarOpacity": 0.51,
 "shadow": false,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 20,
 "minWidth": 460,
 "height": "100%",
 "scrollBarVisible": "rollOver",
 "propagateClick": false,
 "layout": "vertical",
 "overflow": "visible",
 "data": {
  "name": "-right"
 },
 "backgroundOpacity": 1,
 "scrollBarColor": "#0069A3",
 "horizontalAlign": "left",
 "paddingRight": 60,
 "gap": 0
},
{
 "paddingBottom": 0,
 "maxWidth": 60,
 "id": "IconButton_06C40BA5_1140_A63F_41AC_FA560325FD81",
 "maxHeight": 60,
 "verticalAlign": "middle",
 "transparencyActive": false,
 "iconURL": "skin/IconButton_06C40BA5_1140_A63F_41AC_FA560325FD81.jpg",
 "class": "IconButton",
 "rollOverIconURL": "skin/IconButton_06C40BA5_1140_A63F_41AC_FA560325FD81_rollover.jpg",
 "width": "25%",
 "minHeight": 50,
 "paddingLeft": 0,
 "borderRadius": 0,
 "shadow": false,
 "height": "75%",
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 50,
 "pressedIconURL": "skin/IconButton_06C40BA5_1140_A63F_41AC_FA560325FD81_pressed.jpg",
 "click": "this.setComponentVisibility(this.Container_06C41BA5_1140_A63F_41AE_B0CBD78DEFDC, false, 0, null, null, false)",
 "mode": "push",
 "propagateClick": false,
 "data": {
  "name": "X"
 },
 "backgroundOpacity": 0,
 "horizontalAlign": "center",
 "paddingRight": 0,
 "cursor": "hand"
},
{
 "paddingBottom": 0,
 "maxWidth": 2000,
 "id": "Image_062A182F_1140_E20B_41B0_9CB8FFD6AA5A",
 "left": "0%",
 "maxHeight": 1000,
 "verticalAlign": "middle",
 "class": "Image",
 "width": "100%",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "0%",
 "borderRadius": 0,
 "shadow": false,
 "height": "100%",
 "url": "skin/Image_062A182F_1140_E20B_41B0_9CB8FFD6AA5A.jpg",
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 1,
 "propagateClick": false,
 "scaleMode": "fit_outside",
 "data": {
  "name": "photo"
 },
 "backgroundOpacity": 0,
 "horizontalAlign": "center",
 "paddingRight": 0
},
{
 "paddingBottom": 0,
 "id": "Container_062A3830_1140_E215_4195_1698933FE51C",
 "width": "100%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "contentOpaque": false,
 "class": "Container",
 "verticalAlign": "top",
 "minHeight": 0,
 "paddingLeft": 0,
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "height": 60,
 "scrollBarWidth": 10,
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 20,
 "minWidth": 1,
 "layout": "horizontal",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarVisible": "rollOver",
 "propagateClick": false,
 "overflow": "scroll",
 "data": {
  "name": "Container space"
 },
 "backgroundOpacity": 0.3,
 "scrollBarColor": "#000000",
 "horizontalAlign": "right",
 "paddingRight": 0,
 "gap": 0
},
{
 "paddingBottom": 30,
 "children": [
  "this.HTMLText_062AD830_1140_E215_41B0_321699661E7F",
  "this.Button_062AF830_1140_E215_418D_D2FC11B12C47"
 ],
 "id": "Container_062A2830_1140_E215_41AA_EB25B7BD381C",
 "width": "100%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "contentOpaque": false,
 "class": "Container",
 "verticalAlign": "top",
 "minHeight": 520,
 "paddingLeft": 0,
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "scrollBarWidth": 10,
 "scrollBarOpacity": 0.79,
 "shadow": false,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 100,
 "height": "100%",
 "scrollBarVisible": "rollOver",
 "propagateClick": false,
 "layout": "vertical",
 "overflow": "scroll",
 "data": {
  "name": "Container text"
 },
 "backgroundOpacity": 0.3,
 "scrollBarColor": "#E73B2C",
 "horizontalAlign": "left",
 "paddingRight": 0,
 "gap": 10
},
{
 "paddingBottom": 0,
 "id": "Container_062AE830_1140_E215_4180_196ED689F4BD",
 "width": 370,
 "backgroundColorRatios": [
  0,
  1
 ],
 "contentOpaque": false,
 "class": "Container",
 "verticalAlign": "top",
 "layout": "horizontal",
 "minHeight": 1,
 "paddingLeft": 0,
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "height": 40,
 "scrollBarWidth": 10,
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarVisible": "rollOver",
 "propagateClick": false,
 "overflow": "scroll",
 "data": {
  "name": "Container space"
 },
 "backgroundOpacity": 0.3,
 "scrollBarColor": "#000000",
 "horizontalAlign": "left",
 "paddingRight": 0,
 "gap": 10
},
{
 "paddingBottom": 0,
 "maxWidth": 60,
 "id": "IconButton_38922473_0C06_2593_4199_C585853A1AB3",
 "maxHeight": 60,
 "verticalAlign": "top",
 "right": 20,
 "transparencyActive": false,
 "iconURL": "skin/IconButton_38922473_0C06_2593_4199_C585853A1AB3.jpg",
 "class": "IconButton",
 "rollOverIconURL": "skin/IconButton_38922473_0C06_2593_4199_C585853A1AB3_rollover.jpg",
 "width": "100%",
 "minHeight": 50,
 "paddingLeft": 0,
 "top": 20,
 "borderRadius": 0,
 "shadow": false,
 "height": "36.14%",
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 50,
 "pressedIconURL": "skin/IconButton_38922473_0C06_2593_4199_C585853A1AB3_pressed.jpg",
 "click": "this.setComponentVisibility(this.Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15, false, 0, null, null, false)",
 "mode": "push",
 "propagateClick": false,
 "data": {
  "name": "IconButton X"
 },
 "backgroundOpacity": 0,
 "horizontalAlign": "right",
 "paddingRight": 0,
 "cursor": "hand"
},
{
 "paddingBottom": 0,
 "maxWidth": 60,
 "id": "IconButton_2F8A5686_0D4F_6B71_41A1_13CF877A165E",
 "maxHeight": 60,
 "verticalAlign": "top",
 "right": 20,
 "transparencyActive": false,
 "iconURL": "skin/IconButton_2F8A5686_0D4F_6B71_41A1_13CF877A165E.jpg",
 "class": "IconButton",
 "rollOverIconURL": "skin/IconButton_2F8A5686_0D4F_6B71_41A1_13CF877A165E_rollover.jpg",
 "width": "100%",
 "minHeight": 50,
 "paddingLeft": 0,
 "top": 20,
 "borderRadius": 0,
 "shadow": false,
 "height": "36.14%",
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 50,
 "pressedIconURL": "skin/IconButton_2F8A5686_0D4F_6B71_41A1_13CF877A165E_pressed.jpg",
 "click": "this.setComponentVisibility(this.Container_2F8BB687_0D4F_6B7F_4190_9490D02FBC41, false, 0, null, null, false)",
 "mode": "push",
 "propagateClick": false,
 "data": {
  "name": "IconButton X"
 },
 "backgroundOpacity": 0,
 "horizontalAlign": "right",
 "paddingRight": 0,
 "cursor": "hand"
},
{
 "toolTipShadowVerticalLength": 0,
 "paddingBottom": 0,
 "transitionDuration": 500,
 "id": "ViewerAreaLabeled_2A198C4C_0D3B_DFF0_419F_C9A785406D9C",
 "left": "0%",
 "toolTipBackgroundColor": "#F6F6F6",
 "playbackBarBorderRadius": 0,
 "toolTipFontWeight": "normal",
 "playbackBarHeadBorderRadius": 0,
 "width": "100%",
 "class": "ViewerArea",
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadBorderColor": "#000000",
 "playbackBarHeadBorderSize": 0,
 "progressRight": 0,
 "progressOpacity": 1,
 "vrPointerSelectionColor": "#FF6600",
 "paddingLeft": 0,
 "transitionMode": "blending",
 "progressBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowColor": "#000000",
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "progressBackgroundColorDirection": "vertical",
 "toolTipFontStyle": "normal",
 "borderSize": 0,
 "progressBackgroundColorRatios": [
  0.01
 ],
 "height": "100%",
 "firstTransitionDuration": 0,
 "vrPointerSelectionTime": 2000,
 "toolTipShadowOpacity": 1,
 "playbackBarHeadShadow": true,
 "progressBottom": 2,
 "progressBackgroundOpacity": 1,
 "playbackBarProgressBorderColor": "#000000",
 "toolTipBorderRadius": 3,
 "playbackBarBottom": 0,
 "playbackBarOpacity": 1,
 "progressHeight": 10,
 "toolTipTextShadowBlurRadius": 3,
 "playbackBarLeft": 0,
 "progressBorderColor": "#FFFFFF",
 "paddingRight": 0,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "toolTipShadowColor": "#333333",
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "progressBarOpacity": 1,
 "toolTipShadowBlurRadius": 3,
 "toolTipDisplayTime": 2000,
 "toolTipBorderColor": "#767676",
 "toolTipPaddingTop": 4,
 "playbackBarHeadHeight": 15,
 "vrPointerColor": "#FFFFFF",
 "toolTipTextShadowOpacity": 0,
 "toolTipShadowSpread": 0,
 "progressBorderSize": 0,
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "toolTipPaddingLeft": 6,
 "progressLeft": 0,
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "playbackBarProgressOpacity": 1,
 "toolTipPaddingBottom": 4,
 "playbackBarBorderSize": 0,
 "progressBorderRadius": 0,
 "playbackBarBackgroundOpacity": 1,
 "toolTipShadowHorizontalLength": 0,
 "playbackBarHeight": 10,
 "playbackBarHeadShadowOpacity": 0.7,
 "playbackBarBackgroundColorDirection": "vertical",
 "playbackBarHeadWidth": 6,
 "minHeight": 1,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "top": "0%",
 "borderRadius": 0,
 "toolTipFontColor": "#606060",
 "progressBarBorderColor": "#0066FF",
 "playbackBarBorderColor": "#FFFFFF",
 "shadow": false,
 "playbackBarProgressBorderSize": 0,
 "displayTooltipInTouchScreens": true,
 "paddingTop": 0,
 "minWidth": 1,
 "playbackBarHeadShadowHorizontalLength": 0,
 "progressBarBackgroundColorRatios": [
  0
 ],
 "toolTipBorderSize": 1,
 "progressBarBorderSize": 0,
 "propagateClick": false,
 "playbackBarRight": 0,
 "playbackBarHeadOpacity": 1,
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "toolTipFontFamily": "Arial",
 "toolTipOpacity": 1,
 "toolTipFontSize": 12,
 "playbackBarProgressBorderRadius": 0,
 "data": {
  "name": "Viewer photoalbum 1"
 },
 "progressBarBorderRadius": 0,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "playbackBarHeadShadowBlurRadius": 3,
 "playbackBarHeadShadowColor": "#000000",
 "toolTipPaddingRight": 6,
 "playbackBarHeadShadowVerticalLength": 0
},
{
 "paddingBottom": 0,
 "maxWidth": 60,
 "id": "IconButton_2A19BC4C_0D3B_DFF0_419F_D0DCB12FF482",
 "left": 10,
 "maxHeight": 60,
 "verticalAlign": "middle",
 "transparencyActive": false,
 "iconURL": "skin/IconButton_2A19BC4C_0D3B_DFF0_419F_D0DCB12FF482.png",
 "class": "IconButton",
 "rollOverIconURL": "skin/IconButton_2A19BC4C_0D3B_DFF0_419F_D0DCB12FF482_rollover.png",
 "width": "14.22%",
 "minHeight": 50,
 "paddingLeft": 0,
 "top": "20%",
 "bottom": "20%",
 "borderRadius": 0,
 "shadow": false,
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 50,
 "pressedIconURL": "skin/IconButton_2A19BC4C_0D3B_DFF0_419F_D0DCB12FF482_pressed.png",
 "mode": "push",
 "propagateClick": false,
 "data": {
  "name": "IconButton <"
 },
 "backgroundOpacity": 0,
 "horizontalAlign": "center",
 "paddingRight": 0,
 "cursor": "hand"
},
{
 "paddingBottom": 0,
 "maxWidth": 60,
 "id": "IconButton_2A19AC4C_0D3B_DFF0_4181_A2C230C2E510",
 "maxHeight": 60,
 "verticalAlign": "middle",
 "right": 10,
 "transparencyActive": false,
 "iconURL": "skin/IconButton_2A19AC4C_0D3B_DFF0_4181_A2C230C2E510.png",
 "class": "IconButton",
 "rollOverIconURL": "skin/IconButton_2A19AC4C_0D3B_DFF0_4181_A2C230C2E510_rollover.png",
 "width": "14.22%",
 "minHeight": 50,
 "paddingLeft": 0,
 "top": "20%",
 "bottom": "20%",
 "borderRadius": 0,
 "shadow": false,
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 50,
 "pressedIconURL": "skin/IconButton_2A19AC4C_0D3B_DFF0_4181_A2C230C2E510_pressed.png",
 "mode": "push",
 "propagateClick": false,
 "data": {
  "name": "IconButton >"
 },
 "backgroundOpacity": 0,
 "horizontalAlign": "center",
 "paddingRight": 0,
 "cursor": "hand"
},
{
 "paddingBottom": 0,
 "maxWidth": 60,
 "id": "IconButton_2A19CC4C_0D3B_DFF0_41AA_D2AC34177CF1",
 "maxHeight": 60,
 "verticalAlign": "top",
 "right": 20,
 "transparencyActive": false,
 "iconURL": "skin/IconButton_2A19CC4C_0D3B_DFF0_41AA_D2AC34177CF1.jpg",
 "class": "IconButton",
 "rollOverIconURL": "skin/IconButton_2A19CC4C_0D3B_DFF0_41AA_D2AC34177CF1_rollover.jpg",
 "width": "10%",
 "minHeight": 50,
 "paddingLeft": 0,
 "top": 20,
 "borderRadius": 0,
 "shadow": false,
 "height": "10%",
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 50,
 "pressedIconURL": "skin/IconButton_2A19CC4C_0D3B_DFF0_41AA_D2AC34177CF1_pressed.jpg",
 "click": "this.setComponentVisibility(this.Container_2A1A5C4D_0D3B_DFF0_41A9_8FC811D03C8E, false, 0, null, null, false)",
 "mode": "push",
 "propagateClick": false,
 "data": {
  "name": "IconButton X"
 },
 "backgroundOpacity": 0,
 "horizontalAlign": "right",
 "paddingRight": 0,
 "cursor": "hand"
},
{
 "paddingBottom": 0,
 "maxWidth": 2000,
 "id": "Image_06C5BBA5_1140_A63F_41A7_E6D01D4CC397",
 "left": "0%",
 "maxHeight": 1000,
 "verticalAlign": "bottom",
 "class": "Image",
 "width": "100%",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "0%",
 "borderRadius": 0,
 "shadow": false,
 "height": "100%",
 "url": "skin/Image_06C5BBA5_1140_A63F_41A7_E6D01D4CC397.jpg",
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 1,
 "propagateClick": false,
 "scaleMode": "fit_outside",
 "data": {
  "name": "Image"
 },
 "backgroundOpacity": 0,
 "horizontalAlign": "center",
 "paddingRight": 0
},
{
 "paddingBottom": 0,
 "id": "Container_06C59BA5_1140_A63F_41B1_4B41E3B7D98D",
 "width": "100%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "contentOpaque": false,
 "class": "Container",
 "verticalAlign": "top",
 "minHeight": 0,
 "paddingLeft": 0,
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "height": 60,
 "scrollBarWidth": 10,
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 20,
 "minWidth": 1,
 "layout": "horizontal",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarVisible": "rollOver",
 "propagateClick": false,
 "overflow": "scroll",
 "data": {
  "name": "Container space"
 },
 "backgroundOpacity": 0.3,
 "scrollBarColor": "#000000",
 "horizontalAlign": "right",
 "paddingRight": 0,
 "gap": 0
},
{
 "paddingBottom": 30,
 "children": [
  "this.HTMLText_0B42C466_11C0_623D_4193_9FAB57A5AC33",
  "this.Container_0D9BF47A_11C0_E215_41A4_A63C8527FF9C"
 ],
 "id": "Container_06C46BA5_1140_A63F_4151_B5A20B4EA86A",
 "width": "100%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "contentOpaque": false,
 "class": "Container",
 "verticalAlign": "top",
 "minHeight": 520,
 "paddingLeft": 0,
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "scrollBarWidth": 10,
 "scrollBarOpacity": 0.79,
 "shadow": false,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 100,
 "height": "100%",
 "scrollBarVisible": "rollOver",
 "propagateClick": false,
 "layout": "vertical",
 "overflow": "scroll",
 "data": {
  "name": "Container text"
 },
 "backgroundOpacity": 0.3,
 "scrollBarColor": "#E73B2C",
 "horizontalAlign": "left",
 "paddingRight": 0,
 "gap": 10
},
{
 "paddingBottom": 0,
 "id": "Container_06C42BA5_1140_A63F_4195_037A0687532F",
 "width": 370,
 "backgroundColorRatios": [
  0,
  1
 ],
 "contentOpaque": false,
 "class": "Container",
 "verticalAlign": "top",
 "layout": "horizontal",
 "minHeight": 1,
 "paddingLeft": 0,
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "height": 40,
 "scrollBarWidth": 10,
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarVisible": "rollOver",
 "propagateClick": false,
 "overflow": "scroll",
 "data": {
  "name": "Container space"
 },
 "backgroundOpacity": 0.3,
 "scrollBarColor": "#000000",
 "horizontalAlign": "left",
 "paddingRight": 0,
 "gap": 10
},
{
 "paddingBottom": 20,
 "id": "HTMLText_062AD830_1140_E215_41B0_321699661E7F",
 "width": "100%",
 "class": "HTMLText",
 "scrollBarWidth": 10,
 "scrollBarMargin": 2,
 "paddingLeft": 10,
 "minHeight": 1,
 "borderRadius": 0,
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "height": "100%",
 "borderSize": 0,
 "paddingTop": 0,
 "scrollBarVisible": "rollOver",
 "minWidth": 1,
 "propagateClick": false,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#f7931e;font-size:7.57vh;font-family:'Bebas Neue Bold';\">___</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:3.64vh;font-family:'Montserrat';\"><B>LOREM IPSUM</B></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:3.64vh;font-family:'Montserrat';\"><B>DOLOR SIT AMET</B></SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.89vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.19vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#f7931e;font-size:1.89vh;font-family:'Montserrat';\"><B>CONSECTETUR ADIPISCING ELIT. MORBI BIBENDUM PHARETRA LOREM, ACCUMSAN SAN NULLA.</B></SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.19vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.19vh;font-family:Arial, Helvetica, sans-serif;\"/></p><p STYLE=\"margin:0; line-height:1.19vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.19vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.19vh;font-family:Arial, Helvetica, sans-serif;\">Mauris aliquet neque quis libero consequat vestibulum. Donec lacinia consequat dolor viverra sagittis. Praesent consequat porttitor risus, eu condimentum nunc. Proin et velit ac sapien luctus efficitur egestas ac augue. Nunc dictum, augue eget eleifend interdum, quam libero imperdiet lectus, vel scelerisque turpis lectus vel ligula. Duis a porta sem. Maecenas sollicitudin nunc id risus fringilla, a pharetra orci iaculis. Aliquam turpis ligula, tincidunt sit amet consequat ac, imperdiet non dolor.</SPAN></DIV><p STYLE=\"margin:0; line-height:1.19vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.19vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.19vh;font-family:Arial, Helvetica, sans-serif;\">Integer gravida dui quis euismod placerat. Maecenas quis accumsan ipsum. Aliquam gravida velit at dolor mollis, quis luctus mauris vulputate. Proin condimentum id nunc sed sollicitudin.</SPAN></DIV><p STYLE=\"margin:0; line-height:1.89vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.19vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.89vh;font-family:'Montserrat';\"><B>DONEC FEUGIAT:</B></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.19vh;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.68vh;\"> </SPAN>\u2022 Nisl nec mi sollicitudin facilisis </SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.19vh;font-family:Arial, Helvetica, sans-serif;\"> \u2022 Nam sed faucibus est.</SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.19vh;font-family:Arial, Helvetica, sans-serif;\"> \u2022 Ut eget lorem sed leo.</SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.19vh;font-family:Arial, Helvetica, sans-serif;\"> \u2022 Sollicitudin tempor sit amet non urna. </SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.19vh;font-family:Arial, Helvetica, sans-serif;\"> \u2022 Aliquam feugiat mauris sit amet.</SPAN></DIV><p STYLE=\"margin:0; line-height:1.89vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.19vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.89vh;font-family:'Montserrat';\"><B>LOREM IPSUM:</B></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#f7931e;font-size:2.8vh;font-family:'Oswald';\"><B>$150,000</B></SPAN></SPAN></DIV></div>",
 "data": {
  "name": "HTMLText"
 },
 "backgroundOpacity": 0,
 "scrollBarColor": "#F7931E",
 "paddingRight": 10
},
{
 "textDecoration": "none",
 "fontColor": "#FFFFFF",
 "paddingBottom": 0,
 "id": "Button_062AF830_1140_E215_418D_D2FC11B12C47",
 "width": 180,
 "pressedBackgroundOpacity": 1,
 "backgroundColorRatios": [
  0
 ],
 "fontFamily": "Montserrat",
 "iconHeight": 32,
 "class": "Button",
 "verticalAlign": "middle",
 "shadowSpread": 1,
 "shadowColor": "#000000",
 "iconBeforeLabel": true,
 "layout": "horizontal",
 "minHeight": 1,
 "paddingLeft": 0,
 "borderRadius": 0,
 "height": 50,
 "borderColor": "#000000",
 "shadow": false,
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "backgroundColor": [
  "#F7931E"
 ],
 "fontSize": "1.96vh",
 "label": "LOREM IPSUM",
 "mode": "push",
 "propagateClick": false,
 "fontStyle": "normal",
 "pressedBackgroundColorRatios": [
  0
 ],
 "rollOverBackgroundOpacity": 1,
 "data": {
  "name": "Button Lorem Ipsum"
 },
 "backgroundOpacity": 0.8,
 "shadowBlurRadius": 6,
 "horizontalAlign": "center",
 "pressedBackgroundColor": [
  "#000000"
 ],
 "paddingRight": 0,
 "fontWeight": "bold",
 "gap": 5,
 "iconWidth": 32,
 "cursor": "hand"
},
{
 "paddingBottom": 10,
 "id": "HTMLText_0B42C466_11C0_623D_4193_9FAB57A5AC33",
 "width": "100%",
 "class": "HTMLText",
 "scrollBarWidth": 10,
 "scrollBarMargin": 2,
 "paddingLeft": 0,
 "minHeight": 1,
 "borderRadius": 0,
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "height": "45%",
 "borderSize": 0,
 "paddingTop": 0,
 "scrollBarVisible": "rollOver",
 "minWidth": 1,
 "propagateClick": false,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#f7931e;font-size:7.57vh;font-family:'Bebas Neue Bold';\">___</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:3.64vh;font-family:'Montserrat';\"><B>LOREM IPSUM</B></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:3.64vh;font-family:'Montserrat';\"><B>DOLOR SIT AMET</B></SPAN></SPAN></DIV></div>",
 "data": {
  "name": "HTMLText18899"
 },
 "backgroundOpacity": 0,
 "scrollBarColor": "#04A3E1",
 "paddingRight": 0
},
{
 "paddingBottom": 0,
 "children": [
  "this.Image_0B48D65D_11C0_6E0F_41A2_4D6F373BABA0",
  "this.HTMLText_0B4B0DC1_11C0_6277_41A4_201A5BB3F7AE"
 ],
 "id": "Container_0D9BF47A_11C0_E215_41A4_A63C8527FF9C",
 "width": "100%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "contentOpaque": false,
 "class": "Container",
 "verticalAlign": "top",
 "minHeight": 1,
 "paddingLeft": 0,
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "scrollBarWidth": 10,
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "minWidth": 1,
 "height": "80%",
 "scrollBarVisible": "rollOver",
 "propagateClick": false,
 "layout": "horizontal",
 "overflow": "scroll",
 "data": {
  "name": "- content"
 },
 "backgroundOpacity": 0.3,
 "scrollBarColor": "#000000",
 "horizontalAlign": "left",
 "paddingRight": 0,
 "gap": 10
},
{
 "paddingBottom": 0,
 "maxWidth": 200,
 "id": "Image_0B48D65D_11C0_6E0F_41A2_4D6F373BABA0",
 "maxHeight": 200,
 "verticalAlign": "top",
 "class": "Image",
 "width": "25%",
 "url": "skin/Image_0B48D65D_11C0_6E0F_41A2_4D6F373BABA0.jpg",
 "minHeight": 1,
 "paddingLeft": 0,
 "borderRadius": 0,
 "shadow": false,
 "height": "100%",
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 1,
 "propagateClick": false,
 "scaleMode": "fit_inside",
 "data": {
  "name": "agent photo"
 },
 "backgroundOpacity": 0,
 "horizontalAlign": "left",
 "paddingRight": 0
},
{
 "paddingBottom": 10,
 "id": "HTMLText_0B4B0DC1_11C0_6277_41A4_201A5BB3F7AE",
 "width": "75%",
 "class": "HTMLText",
 "scrollBarWidth": 10,
 "scrollBarMargin": 2,
 "paddingLeft": 10,
 "minHeight": 1,
 "borderRadius": 0,
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "height": "100%",
 "borderSize": 0,
 "paddingTop": 0,
 "scrollBarVisible": "rollOver",
 "minWidth": 1,
 "propagateClick": false,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#f7931e;font-size:2.03vh;font-family:'Montserrat';\"><B>JOHN DOE</B></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.68vh;font-family:'Montserrat';\">LICENSED REAL ESTATE SALESPERSON</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.19vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.19vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.19vh;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#999999;font-family:'Montserrat';\">Tlf.: +11 111 111 111</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.19vh;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#999999;font-family:'Montserrat';\">jhondoe@realestate.com</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.19vh;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#999999;font-family:'Montserrat';\">www.loremipsum.com</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.19vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.19vh;font-family:Arial, Helvetica, sans-serif;\"/></p><p STYLE=\"margin:0; line-height:1.19vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.19vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.19vh;font-family:Arial, Helvetica, sans-serif;\">Mauris aliquet neque quis libero consequat vestibulum. Donec lacinia consequat dolor viverra sagittis. Praesent consequat porttitor risus, eu condimentum nunc. Proin et velit ac sapien luctus efficitur egestas ac augue. Nunc dictum, augue eget eleifend interdum, quam libero imperdiet lectus, vel scelerisque turpis lectus vel ligula. Duis a porta sem. Maecenas sollicitudin nunc id risus fringilla, a pharetra orci iaculis. Aliquam turpis ligula, tincidunt sit amet consequat ac, imperdiet non dolor.</SPAN></DIV></div>",
 "data": {
  "name": "HTMLText19460"
 },
 "backgroundOpacity": 0,
 "scrollBarColor": "#F7931E",
 "paddingRight": 10
}],
 "vrPolyfillScale": 1,
 "mobileMipmappingEnabled": false,
 "minHeight": 20,
 "paddingLeft": 0,
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "scrollBarWidth": 10,
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 20,
 "height": "100%",
 "scrollBarVisible": "rollOver",
 "buttonToggleFullscreen": "this.Button_4CF1FD24_5A86_3DF2_41B3_7CDBA2E3D44A",
 "backgroundPreloadEnabled": true,
 "propagateClick": true,
 "layout": "absolute",
 "overflow": "visible",
 "downloadEnabled": false,
 "mouseWheelEnabled": true,
 "data": {
  "name": "Player468"
 },
 "scrollBarColor": "#000000",
 "horizontalAlign": "left",
 "paddingRight": 0,
 "gap": 10
};

    
    function HistoryData(playList) {
        this.playList = playList;
        this.list = [];
        this.pointer = -1;
    }

    HistoryData.prototype.add = function(index){
        if(this.pointer < this.list.length && this.list[this.pointer] == index) {
            return;
        }
        ++this.pointer;
        this.list.splice(this.pointer, this.list.length - this.pointer, index);
    };

    HistoryData.prototype.back = function(){
        if(!this.canBack()) return;
        this.playList.set('selectedIndex', this.list[--this.pointer]);
    };

    HistoryData.prototype.forward = function(){
        if(!this.canForward()) return;
        this.playList.set('selectedIndex', this.list[++this.pointer]);
    };

    HistoryData.prototype.canBack = function(){
        return this.pointer > 0;
    };

    HistoryData.prototype.canForward = function(){
        return this.pointer >= 0 && this.pointer < this.list.length-1;
    };
    //

    if(script.data == undefined)
        script.data = {};
    script.data["history"] = {};    //playListID -> HistoryData

    TDV.PlayerAPI.defineScript(script);
})();
