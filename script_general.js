(function(){
let translateObjs = {};
const trans = (...a) => {
    return translateObjs[a[0x0]] = a, '';
};
function regTextVar(a, b) {
    var c = ![];
    return d(b);
    function d(k, l) {
        switch (k['toLowerCase']()) {
        case 'title':
        case 'subtitle':
        case 'photo.title':
        case 'photo.description':
            var m = (function () {
                switch (k['toLowerCase']()) {
                case 'title':
                case 'photo.title':
                    return 'media.label';
                case 'subtitle':
                    return 'media.data.subtitle';
                case 'photo.description':
                    return 'media.data.description';
                }
            }());
            if (m)
                return function () {
                    var r, s, t = (l && l['viewerName'] ? this['getComponentByName'](l['viewerName']) : undefined) || this['getMainViewer']();
                    if (k['toLowerCase']()['startsWith']('photo'))
                        r = this['getByClassName']('PhotoAlbumPlayListItem')['filter'](function (v) {
                            var w = v['get']('player');
                            return w && w['get']('viewerArea') == t;
                        })['map'](function (v) {
                            return v['get']('media')['get']('playList');
                        });
                    else
                        r = this['_getPlayListsWithViewer'](t), s = j['bind'](this, t);
                    if (!c) {
                        for (var u = 0x0; u < r['length']; ++u) {
                            r[u]['bind']('changing', f, this);
                        }
                        c = !![];
                    }
                    return i['call'](this, r, m, s);
                };
            break;
        case 'tour.name':
        case 'tour.description':
            return function () {
                return this['get']('data')['tour']['locManager']['trans'](k);
            };
        default:
            if (k['toLowerCase']()['startsWith']('viewer.')) {
                var n = k['split']('.')['map'](function (r) {
                        return r['trim']();
                    }), o = n[0x1];
                if (o) {
                    var p = n['slice'](0x2)['join']('.');
                    return d(p, { 'viewerName': o });
                }
            } else {
                if (k['toLowerCase']()['startsWith']('quiz.') && 'Quiz' in TDV) {
                    var q = undefined, m = (function () {
                            switch (k['toLowerCase']()) {
                            case 'quiz.questions.answered':
                                return TDV['Quiz']['PROPERTY']['QUESTIONS_ANSWERED'];
                            case 'quiz.question.count':
                                return TDV['Quiz']['PROPERTY']['QUESTION_COUNT'];
                            case 'quiz.items.found':
                                return TDV['Quiz']['PROPERTY']['ITEMS_FOUND'];
                            case 'quiz.item.count':
                                return TDV['Quiz']['PROPERTY']['ITEM_COUNT'];
                            case 'quiz.score':
                                return TDV['Quiz']['PROPERTY']['SCORE'];
                            case 'quiz.score.total':
                                return TDV['Quiz']['PROPERTY']['TOTAL_SCORE'];
                            case 'quiz.time.remaining':
                                return TDV['Quiz']['PROPERTY']['REMAINING_TIME'];
                            case 'quiz.time.elapsed':
                                return TDV['Quiz']['PROPERTY']['ELAPSED_TIME'];
                            case 'quiz.time.limit':
                                return TDV['Quiz']['PROPERTY']['TIME_LIMIT'];
                            case 'quiz.media.items.found':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_ITEMS_FOUND'];
                            case 'quiz.media.item.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_ITEM_COUNT'];
                            case 'quiz.media.questions.answered':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_QUESTIONS_ANSWERED'];
                            case 'quiz.media.question.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_QUESTION_COUNT'];
                            case 'quiz.media.score':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_SCORE'];
                            case 'quiz.media.score.total':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_TOTAL_SCORE'];
                            case 'quiz.media.index':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_INDEX'];
                            case 'quiz.media.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_COUNT'];
                            case 'quiz.media.visited':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_VISITED_COUNT'];
                            default:
                                var s = /quiz\.([\w_]+)\.(.+)/['exec'](k);
                                if (s) {
                                    q = s[0x1];
                                    switch ('quiz.' + s[0x2]) {
                                    case 'quiz.score':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['SCORE'];
                                    case 'quiz.score.total':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['TOTAL_SCORE'];
                                    case 'quiz.media.items.found':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_ITEMS_FOUND'];
                                    case 'quiz.media.item.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_ITEM_COUNT'];
                                    case 'quiz.media.questions.answered':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_QUESTIONS_ANSWERED'];
                                    case 'quiz.media.question.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_QUESTION_COUNT'];
                                    case 'quiz.questions.answered':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['QUESTIONS_ANSWERED'];
                                    case 'quiz.question.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['QUESTION_COUNT'];
                                    case 'quiz.items.found':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['ITEMS_FOUND'];
                                    case 'quiz.item.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['ITEM_COUNT'];
                                    case 'quiz.media.score':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_SCORE'];
                                    case 'quiz.media.score.total':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_TOTAL_SCORE'];
                                    }
                                }
                            }
                        }());
                    if (m)
                        return function () {
                            var r = this['get']('data')['quiz'];
                            if (r) {
                                if (!c) {
                                    if (q != undefined) {
                                        if (q == 'global') {
                                            var s = this['get']('data')['quizConfig'], t = s['objectives'];
                                            for (var u = 0x0, v = t['length']; u < v; ++u) {
                                                r['bind'](TDV['Quiz']['EVENT_OBJECTIVE_PROPERTIES_CHANGE'], h['call'](this, t[u]['id'], m), this);
                                            }
                                        } else
                                            r['bind'](TDV['Quiz']['EVENT_OBJECTIVE_PROPERTIES_CHANGE'], h['call'](this, q, m), this);
                                    } else
                                        r['bind'](TDV['Quiz']['EVENT_PROPERTIES_CHANGE'], g['call'](this, m), this);
                                    c = !![];
                                }
                                try {
                                    var w = 0x0;
                                    if (q != undefined) {
                                        if (q == 'global') {
                                            var s = this['get']('data')['quizConfig'], t = s['objectives'];
                                            for (var u = 0x0, v = t['length']; u < v; ++u) {
                                                w += r['getObjective'](t[u]['id'], m);
                                            }
                                        } else
                                            w = r['getObjective'](q, m);
                                    } else {
                                        w = r['get'](m);
                                        if (m == TDV['Quiz']['PROPERTY']['PANORAMA_INDEX'])
                                            w += 0x1;
                                    }
                                    return w;
                                } catch (x) {
                                    return undefined;
                                }
                            }
                        };
                }
            }
            break;
        }
        return function () {
            return '';
        };
    }
    function e() {
        var k = this['get']('data');
        k['updateText'](k['translateObjs'][a], a['split']('.')[0x0]);
        let l = a['split']('.'), m = l[0x0] + '_vr';
        m in this && k['updateText'](k['translateObjs'][a], m);
    }
    function f(k) {
        var l = k['data']['nextSelectedIndex'];
        if (l >= 0x0) {
            var m = k['source']['get']('items')[l], n = function () {
                    m['unbind']('begin', n, this, !![]), e['call'](this);
                };
            m['bind']('begin', n, this, !![]);
        }
    }
    function g(k) {
        return function (l) {
            k in l && e['call'](this);
        }['bind'](this);
    }
    function h(k, l) {
        return function (m, n) {
            k == m && l in n && e['call'](this);
        }['bind'](this);
    }
    function i(k, l, m) {
        for (var n = 0x0; n < k['length']; ++n) {
            var o = k[n], p = o['get']('selectedIndex');
            if (p >= 0x0) {
                var q = l['split']('.'), r = o['get']('items')[p];
                if (m !== undefined && !m['call'](this, r))
                    continue;
                for (var s = 0x0; s < q['length']; ++s) {
                    if (r == undefined)
                        return '';
                    r = 'get' in r ? r['get'](q[s]) : r[q[s]];
                }
                return r;
            }
        }
        return '';
    }
    function j(k, l) {
        var m = l['get']('player');
        return m !== undefined && m['get']('viewerArea') == k;
    }
}
var script = {"scripts":{"playAudioList":TDV.Tour.Script.playAudioList,"_getPlayListsWithViewer":TDV.Tour.Script._getPlayListsWithViewer,"startPanoramaWithCamera":TDV.Tour.Script.startPanoramaWithCamera,"quizShowTimeout":TDV.Tour.Script.quizShowTimeout,"changePlayListWithSameSpot":TDV.Tour.Script.changePlayListWithSameSpot,"setObjectsVisibilityByTags":TDV.Tour.Script.setObjectsVisibilityByTags,"clone":TDV.Tour.Script.clone,"getCurrentPlayers":TDV.Tour.Script.getCurrentPlayers,"getMainViewer":TDV.Tour.Script.getMainViewer,"fixTogglePlayPauseButton":TDV.Tour.Script.fixTogglePlayPauseButton,"takeScreenshot":TDV.Tour.Script.takeScreenshot,"openLink":TDV.Tour.Script.openLink,"setMediaBehaviour":TDV.Tour.Script.setMediaBehaviour,"pauseCurrentPlayers":TDV.Tour.Script.pauseCurrentPlayers,"setObjectsVisibility":TDV.Tour.Script.setObjectsVisibility,"getActivePlayerWithViewer":TDV.Tour.Script.getActivePlayerWithViewer,"showComponentsWhileMouseOver":TDV.Tour.Script.showComponentsWhileMouseOver,"setValue":TDV.Tour.Script.setValue,"playGlobalAudioWhilePlay":TDV.Tour.Script.playGlobalAudioWhilePlay,"enableVR":TDV.Tour.Script.enableVR,"setPanoramaCameraWithCurrentSpot":TDV.Tour.Script.setPanoramaCameraWithCurrentSpot,"showPopupPanoramaVideoOverlay":TDV.Tour.Script.showPopupPanoramaVideoOverlay,"getKey":TDV.Tour.Script.getKey,"textToSpeech":TDV.Tour.Script.textToSpeech,"toggleMeasurementsVisibility":TDV.Tour.Script.toggleMeasurementsVisibility,"resumePlayers":TDV.Tour.Script.resumePlayers,"updateVideoCues":TDV.Tour.Script.updateVideoCues,"cloneBindings":TDV.Tour.Script.cloneBindings,"getPixels":TDV.Tour.Script.getPixels,"showPopupImage":TDV.Tour.Script.showPopupImage,"initAnalytics":TDV.Tour.Script.initAnalytics,"resumeGlobalAudios":TDV.Tour.Script.resumeGlobalAudios,"syncPlaylists":TDV.Tour.Script.syncPlaylists,"restartTourWithoutInteraction":TDV.Tour.Script.restartTourWithoutInteraction,"toggleMeasurement":TDV.Tour.Script.toggleMeasurement,"quizSetItemFound":TDV.Tour.Script.quizSetItemFound,"getMediaByName":TDV.Tour.Script.getMediaByName,"setModel3DCameraSpot":TDV.Tour.Script.setModel3DCameraSpot,"createTweenModel3D":TDV.Tour.Script.createTweenModel3D,"getPlayListWithItem":TDV.Tour.Script.getPlayListWithItem,"getActivePlayersWithViewer":TDV.Tour.Script.getActivePlayersWithViewer,"setMeasurementUnits":TDV.Tour.Script.setMeasurementUnits,"unregisterKey":TDV.Tour.Script.unregisterKey,"isPanorama":TDV.Tour.Script.isPanorama,"toggleTextToSpeechComponent":TDV.Tour.Script.toggleTextToSpeechComponent,"getComponentByName":TDV.Tour.Script.getComponentByName,"setEndToItemIndex":TDV.Tour.Script.setEndToItemIndex,"initOverlayGroupRotationOnClick":TDV.Tour.Script.initOverlayGroupRotationOnClick,"executeAudioAction":TDV.Tour.Script.executeAudioAction,"getGlobalAudio":TDV.Tour.Script.getGlobalAudio,"keepCompVisible":TDV.Tour.Script.keepCompVisible,"setPlayListSelectedIndex":TDV.Tour.Script.setPlayListSelectedIndex,"sendAnalyticsData":TDV.Tour.Script.sendAnalyticsData,"clonePanoramaCamera":TDV.Tour.Script.clonePanoramaCamera,"updateIndexGlobalZoomImage":TDV.Tour.Script.updateIndexGlobalZoomImage,"loadFromCurrentMediaPlayList":TDV.Tour.Script.loadFromCurrentMediaPlayList,"triggerOverlay":TDV.Tour.Script.triggerOverlay,"init":TDV.Tour.Script.init,"downloadFile":TDV.Tour.Script.downloadFile,"setOverlayBehaviour":TDV.Tour.Script.setOverlayBehaviour,"getCurrentPlayerWithMedia":TDV.Tour.Script.getCurrentPlayerWithMedia,"getAudioByTags":TDV.Tour.Script.getAudioByTags,"getStateTextToSpeech":TDV.Tour.Script.getStateTextToSpeech,"registerKey":TDV.Tour.Script.registerKey,"getMediaHeight":TDV.Tour.Script.getMediaHeight,"updateMediaLabelFromPlayList":TDV.Tour.Script.updateMediaLabelFromPlayList,"toggleVR":TDV.Tour.Script.toggleVR,"_initTTSTooltips":TDV.Tour.Script._initTTSTooltips,"startMeasurement":TDV.Tour.Script.startMeasurement,"unloadViewer":TDV.Tour.Script.unloadViewer,"setMainMediaByName":TDV.Tour.Script.setMainMediaByName,"openEmbeddedPDF":TDV.Tour.Script.openEmbeddedPDF,"stopAndGoCamera":TDV.Tour.Script.stopAndGoCamera,"disableVR":TDV.Tour.Script.disableVR,"cleanSelectedMeasurements":TDV.Tour.Script.cleanSelectedMeasurements,"cleanAllMeasurements":TDV.Tour.Script.cleanAllMeasurements,"showPopupMedia":TDV.Tour.Script.showPopupMedia,"setPanoramaCameraWithSpot":TDV.Tour.Script.setPanoramaCameraWithSpot,"quizShowQuestion":TDV.Tour.Script.quizShowQuestion,"quizShowScore":TDV.Tour.Script.quizShowScore,"getFirstPlayListWithMedia":TDV.Tour.Script.getFirstPlayListWithMedia,"copyToClipboard":TDV.Tour.Script.copyToClipboard,"setComponentsVisibilityByTags":TDV.Tour.Script.setComponentsVisibilityByTags,"existsKey":TDV.Tour.Script.existsKey,"getOverlaysByGroupname":TDV.Tour.Script.getOverlaysByGroupname,"getPanoramaOverlaysByTags":TDV.Tour.Script.getPanoramaOverlaysByTags,"setObjectsVisibilityByID":TDV.Tour.Script.setObjectsVisibilityByID,"htmlToPlainText":TDV.Tour.Script.htmlToPlainText,"getPlayListItemByMedia":TDV.Tour.Script.getPlayListItemByMedia,"executeFunctionWhenChange":TDV.Tour.Script.executeFunctionWhenChange,"pauseGlobalAudio":TDV.Tour.Script.pauseGlobalAudio,"getMediaFromPlayer":TDV.Tour.Script.getMediaFromPlayer,"startPanoramaWithModel":TDV.Tour.Script.startPanoramaWithModel,"getOverlays":TDV.Tour.Script.getOverlays,"getComponentsByTags":TDV.Tour.Script.getComponentsByTags,"getPlayListsWithMedia":TDV.Tour.Script.getPlayListsWithMedia,"setCameraSameSpotAsMedia":TDV.Tour.Script.setCameraSameSpotAsMedia,"initQuiz":TDV.Tour.Script.initQuiz,"stopMeasurement":TDV.Tour.Script.stopMeasurement,"setStartTimeVideo":TDV.Tour.Script.setStartTimeVideo,"visibleComponentsIfPlayerFlagEnabled":TDV.Tour.Script.visibleComponentsIfPlayerFlagEnabled,"updateDeepLink":TDV.Tour.Script.updateDeepLink,"executeJS":TDV.Tour.Script.executeJS,"getPlayListItemIndexByMedia":TDV.Tour.Script.getPlayListItemIndexByMedia,"isCardboardViewMode":TDV.Tour.Script.isCardboardViewMode,"quizResumeTimer":TDV.Tour.Script.quizResumeTimer,"showWindow":TDV.Tour.Script.showWindow,"historyGoForward":TDV.Tour.Script.historyGoForward,"createTween":TDV.Tour.Script.createTween,"setModel3DCameraWithCurrentSpot":TDV.Tour.Script.setModel3DCameraWithCurrentSpot,"_initSplitViewer":TDV.Tour.Script._initSplitViewer,"startModel3DWithCameraSpot":TDV.Tour.Script.startModel3DWithCameraSpot,"shareSocial":TDV.Tour.Script.shareSocial,"_initTwinsViewer":TDV.Tour.Script._initTwinsViewer,"getMediaByTags":TDV.Tour.Script.getMediaByTags,"pauseGlobalAudiosWhilePlayItem":TDV.Tour.Script.pauseGlobalAudiosWhilePlayItem,"setStartTimeVideoSync":TDV.Tour.Script.setStartTimeVideoSync,"autotriggerAtStart":TDV.Tour.Script.autotriggerAtStart,"stopGlobalAudios":TDV.Tour.Script.stopGlobalAudios,"setMainMediaByIndex":TDV.Tour.Script.setMainMediaByIndex,"stopTextToSpeech":TDV.Tour.Script.stopTextToSpeech,"isComponentVisible":TDV.Tour.Script.isComponentVisible,"setDirectionalPanoramaAudio":TDV.Tour.Script.setDirectionalPanoramaAudio,"pauseGlobalAudios":TDV.Tour.Script.pauseGlobalAudios,"setMeasurementsVisibility":TDV.Tour.Script.setMeasurementsVisibility,"_initItemWithComps":TDV.Tour.Script._initItemWithComps,"setComponentVisibility":TDV.Tour.Script.setComponentVisibility,"showWindowBase":TDV.Tour.Script.showWindowBase,"playGlobalAudioWhilePlayActiveMedia":TDV.Tour.Script.playGlobalAudioWhilePlayActiveMedia,"getActiveMediaWithViewer":TDV.Tour.Script.getActiveMediaWithViewer,"setMapLocation":TDV.Tour.Script.setMapLocation,"setOverlaysVisibilityByTags":TDV.Tour.Script.setOverlaysVisibilityByTags,"quizStart":TDV.Tour.Script.quizStart,"mixObject":TDV.Tour.Script.mixObject,"setSurfaceSelectionHotspotMode":TDV.Tour.Script.setSurfaceSelectionHotspotMode,"showPopupPanoramaOverlay":TDV.Tour.Script.showPopupPanoramaOverlay,"executeAudioActionByTags":TDV.Tour.Script.executeAudioActionByTags,"getPanoramaOverlayByName":TDV.Tour.Script.getPanoramaOverlayByName,"changeOpacityWhilePlay":TDV.Tour.Script.changeOpacityWhilePlay,"copyObjRecursively":TDV.Tour.Script.copyObjRecursively,"getOverlaysByTags":TDV.Tour.Script.getOverlaysByTags,"skip3DTransitionOnce":TDV.Tour.Script.skip3DTransitionOnce,"changeBackgroundWhilePlay":TDV.Tour.Script.changeBackgroundWhilePlay,"quizFinish":TDV.Tour.Script.quizFinish,"historyGoBack":TDV.Tour.Script.historyGoBack,"getPlayListItems":TDV.Tour.Script.getPlayListItems,"translate":TDV.Tour.Script.translate,"assignObjRecursively":TDV.Tour.Script.assignObjRecursively,"playGlobalAudio":TDV.Tour.Script.playGlobalAudio,"_getObjectsByTags":TDV.Tour.Script._getObjectsByTags,"stopGlobalAudio":TDV.Tour.Script.stopGlobalAudio,"quizPauseTimer":TDV.Tour.Script.quizPauseTimer,"getMediaWidth":TDV.Tour.Script.getMediaWidth,"getModel3DInnerObject":TDV.Tour.Script.getModel3DInnerObject,"textToSpeechComponent":TDV.Tour.Script.textToSpeechComponent,"setOverlaysVisibility":TDV.Tour.Script.setOverlaysVisibility,"setModel3DCameraSequence":TDV.Tour.Script.setModel3DCameraSequence,"setLocale":TDV.Tour.Script.setLocale,"getRootOverlay":TDV.Tour.Script.getRootOverlay,"getQuizTotalObjectiveProperty":TDV.Tour.Script.getQuizTotalObjectiveProperty},"propagateClick":false,"id":"rootPlayer","children":["this.MainViewer"],"backgroundColor":["#FFFFFF"],"layout":"absolute","data":{"locales":{"es":"locale/es.txt"},"displayTooltipInTouchScreens":true,"textToSpeechConfig":{"pitch":1,"speechOnInfoWindow":false,"rate":1,"speechOnQuizQuestion":false,"speechOnTooltip":false,"stopBackgroundAudio":false,"volume":1},"defaultLocale":"es","history":{},"name":"Player484"},"scrollBarMargin":2,"backgroundColorRatios":[0],"gap":10,"minHeight":0,"class":"Player","minWidth":0,"scrollBarColor":"#000000","defaultMenu":["fullscreen","mute","rotation"],"start":"this.init()","height":"100%","width":"100%","xrPanelsEnabled":true,"hash": "193ab22430ca7133e1396b09f4d902a979d7ec38a3ea5817397b13ed2942dcc4", "definitions": [{"id":"panorama_57E313BE_5BD2_8681_41B1_84687B6F8A4E_camera","class":"PanoramaCamera","initialPosition":{"pitch":0,"class":"PanoramaCameraPosition","yaw":0},"enterPointingToHorizon":true,"initialSequence":"this.sequence_512BFB41_5BD2_8782_41CD_9DB2DD58B9C4"},{"id":"MainViewerPanoramaPlayer","arrowKeysAction":"translate","mouseControlMode":"drag_rotation","class":"PanoramaPlayer","keepModel3DLoadedWithoutLocation":true,"touchControlMode":"drag_rotation","displayPlaybackBar":true,"viewerArea":"this.MainViewer","aaEnabled":true},{"playbackBarBackgroundColorDirection":"vertical","playbackBarRight":0,"playbackBarProgressBorderRadius":0,"toolTipBackgroundColor":"#F6F6F6","playbackBarProgressBackgroundColor":["#3399FF"],"subtitlesTextShadowOpacity":1,"playbackBarHeadShadowOpacity":0.7,"subtitlesTextShadowHorizontalLength":1,"subtitlesTextShadowVerticalLength":1,"toolTipPaddingTop":4,"data":{"name":"Main Viewer"},"surfaceReticleSelectionColor":"#FFFFFF","toolTipPaddingBottom":4,"vrPointerSelectionColor":"#FF6600","subtitlesFontColor":"#FFFFFF","playbackBarBorderColor":"#FFFFFF","playbackBarProgressBackgroundColorRatios":[0],"playbackBarProgressBorderColor":"#000000","toolTipShadowColor":"#333138","subtitlesTop":0,"playbackBarBorderRadius":0,"playbackBarHeadShadowHorizontalLength":0,"toolTipFontFamily":"Arial","subtitlesTextShadowColor":"#000000","playbackBarHeadBorderRadius":0,"progressOpacity":0.7,"progressBackgroundColorRatios":[0],"progressRight":"33%","progressBarBackgroundColorDirection":"horizontal","subtitlesFontSize":"3vmin","subtitlesBackgroundOpacity":0.2,"progressBarBorderColor":"#000000","progressBarBackgroundColorRatios":[0],"playbackBarHeadBorderColor":"#000000","playbackBarBorderSize":0,"toolTipBorderColor":"#767676","subtitlesBorderColor":"#FFFFFF","progressBarBackgroundColor":["#3399FF"],"vrPointerSelectionTime":2000,"progressBorderColor":"#000000","toolTipPaddingLeft":6,"progressBackgroundColor":["#000000"],"vrThumbstickRotationStep":20,"subtitlesFontFamily":"Arial","vrPointerColor":"#FFFFFF","playbackBarHeadShadowBlurRadius":3,"propagateClick":false,"id":"MainViewer","playbackBarHeadHeight":15,"playbackBarBackgroundOpacity":1,"playbackBarLeft":0,"firstTransitionDuration":0,"progressBottom":10,"progressHeight":2,"subtitlesBottom":50,"progressBorderSize":0,"toolTipFontColor":"#606060","toolTipTextShadowColor":"#000000","progressBarBorderRadius":2,"playbackBarHeadBackgroundColorRatios":[0,1],"progressBarBorderSize":0,"playbackBarHeadBorderSize":0,"playbackBarHeadShadow":true,"surfaceReticleColor":"#FFFFFF","playbackBarHeadShadowColor":"#000000","minHeight":50,"playbackBarHeadBackgroundColor":["#111111","#666666"],"subtitlesGap":0,"minWidth":100,"class":"ViewerArea","progressBorderRadius":2,"playbackBarBottom":5,"playbackBarHeadShadowVerticalLength":0,"progressLeft":"33%","toolTipPaddingRight":6,"playbackBarBackgroundColor":["#FFFFFF"],"toolTipFontSize":"1.11vmin","playbackBarHeight":10,"subtitlesBackgroundColor":"#000000","height":"100%","playbackBarHeadWidth":6,"width":"100%","playbackBarProgressBorderSize":0},{"class":"Panorama","id":"panorama_57E313BE_5BD2_8681_41B1_84687B6F8A4E","hfov":360,"vfov":180,"hfovMax":130,"thumbnailUrl":"media/panorama_57E313BE_5BD2_8681_41B1_84687B6F8A4E_t.webp","hfovMin":"150%","frames":[{"thumbnailUrl":"media/panorama_57E313BE_5BD2_8681_41B1_84687B6F8A4E_t.webp","cube":{"class":"ImageResource","levels":[{"rowCount":3,"height":1536,"url":"media/panorama_57E313BE_5BD2_8681_41B1_84687B6F8A4E_0/{face}/0/{row}_{column}.webp","colCount":18,"class":"TiledImageResourceLevel","width":9216,"tags":"ondemand"},{"rowCount":2,"height":1024,"url":"media/panorama_57E313BE_5BD2_8681_41B1_84687B6F8A4E_0/{face}/1/{row}_{column}.webp","colCount":12,"class":"TiledImageResourceLevel","width":6144,"tags":"ondemand"},{"rowCount":1,"height":512,"url":"media/panorama_57E313BE_5BD2_8681_41B1_84687B6F8A4E_0/{face}/2/{row}_{column}.webp","colCount":6,"class":"TiledImageResourceLevel","width":3072,"tags":["ondemand","preload"]}]},"class":"CubicPanoramaFrame"}],"overlays":["this.overlay_55EDA6D5_5BDF_8E83_41CB_680141264B9F","this.overlay_549CC94F_5BDE_839F_419C_9748F826415E","this.overlay_49CEE77A_5BF3_8F81_41BC_46CD8D8166E7","this.overlay_49C3E3D6_5BFE_868E_41CF_AF6680673A6C","this.overlay_4AB7A726_5BF3_8F8E_41C2_66A38CE31D2C","this.overlay_49C7CD2E_5BF3_839E_41D5_340133B88B87","this.overlay_4A35C8D5_5BF5_8283_41C3_CB0CA8FBCB12","this.overlay_4B2870CA_5BF5_8281_41D2_A5811E713AAE","this.overlay_4AFA097E_5BF7_827E_41D5_88C54DB22BE2","this.overlay_49FA9071_5BF6_8183_41CB_0D91993AD5D0"],"adjacentPanoramas":[{"data":{"overlayID":"overlay_55EDA6D5_5BDF_8E83_41CB_680141264B9F"},"distance":32.11,"backwardYaw":-6.53,"panorama":"this.panorama_4A74318E_5BFD_829E_4185_2042D9867411","yaw":10.88,"select":"this.overlay_55EDA6D5_5BDF_8E83_41CB_680141264B9F.get('areas').forEach(function(a){ a.trigger('click') })","class":"AdjacentPanorama"}],"label":trans('panorama_57E313BE_5BD2_8681_41B1_84687B6F8A4E.label'),"data":{"label":"IZCUCHACA MEDIO OK"}},{"id":"mainPlayList","items":[{"camera":"this.panorama_57E313BE_5BD2_8681_41B1_84687B6F8A4E_camera","media":"this.panorama_57E313BE_5BD2_8681_41B1_84687B6F8A4E","player":"this.MainViewerPanoramaPlayer","class":"PanoramaPlayListItem","begin":"this.setEndToItemIndex(this.mainPlayList, 0, 1)"},{"camera":"this.panorama_4A74318E_5BFD_829E_4185_2042D9867411_camera","media":"this.panorama_4A74318E_5BFD_829E_4185_2042D9867411","end":"this.trigger('tourEnded')","player":"this.MainViewerPanoramaPlayer","class":"PanoramaPlayListItem","begin":"this.setEndToItemIndex(this.mainPlayList, 1, 0)"}],"class":"PlayList"},{"id":"panorama_4A74318E_5BFD_829E_4185_2042D9867411_camera","class":"PanoramaCamera","initialPosition":{"pitch":0,"class":"PanoramaCameraPosition","yaw":0},"enterPointingToHorizon":true,"initialSequence":"this.sequence_4BCB15EB_5BFD_8287_41CC_2B08E73B2B03"},{"class":"Panorama","id":"panorama_4A74318E_5BFD_829E_4185_2042D9867411","hfov":360,"vfov":180,"hfovMax":130,"thumbnailUrl":"media/panorama_4A74318E_5BFD_829E_4185_2042D9867411_t.webp","hfovMin":"150%","frames":[{"thumbnailUrl":"media/panorama_4A74318E_5BFD_829E_4185_2042D9867411_t.webp","cube":{"class":"ImageResource","levels":[{"rowCount":3,"height":1536,"url":"media/panorama_4A74318E_5BFD_829E_4185_2042D9867411_0/{face}/0/{row}_{column}.webp","colCount":18,"class":"TiledImageResourceLevel","width":9216,"tags":"ondemand"},{"rowCount":2,"height":1024,"url":"media/panorama_4A74318E_5BFD_829E_4185_2042D9867411_0/{face}/1/{row}_{column}.webp","colCount":12,"class":"TiledImageResourceLevel","width":6144,"tags":"ondemand"},{"rowCount":1,"height":512,"url":"media/panorama_4A74318E_5BFD_829E_4185_2042D9867411_0/{face}/2/{row}_{column}.webp","colCount":6,"class":"TiledImageResourceLevel","width":3072,"tags":["ondemand","preload"]}]},"class":"CubicPanoramaFrame"}],"overlays":["this.overlay_4A521B6E_5BD6_8781_41C1_067D7E0492F8","this.overlay_4A0A36A0_5BD5_8E82_41D0_F34E5BC2037B"],"adjacentPanoramas":[{"data":{"overlayID":"overlay_4A521B6E_5BD6_8781_41C1_067D7E0492F8"},"distance":100,"backwardYaw":10.88,"panorama":"this.panorama_57E313BE_5BD2_8681_41B1_84687B6F8A4E","yaw":-6.53,"select":"this.overlay_4A521B6E_5BD6_8781_41C1_067D7E0492F8.get('areas').forEach(function(a){ a.trigger('click') })","class":"AdjacentPanorama"}],"label":trans('panorama_4A74318E_5BFD_829E_4185_2042D9867411.label'),"data":{"label":"VENTURA ALTO LADO RIEL"}},{"movements":[{"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","easing":"cubic_in","yawDelta":18.5},{"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","yawDelta":323},{"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","easing":"cubic_out","yawDelta":18.5}],"id":"sequence_512BFB41_5BD2_8782_41CD_9DB2DD58B9C4","class":"PanoramaCameraSequence"},{"data":{"hasPanoramaAction":true,"label":"UBICACION"},"maps":[],"items":[{"pitch":-3.02,"hfov":3.86,"distance":50,"yaw":10.88,"class":"HotspotPanoramaOverlayImage","scaleMode":"fit_inside","data":{"label":"UBICACION"},"image":"this.res_4BB86614_5BD7_8181_41D5_A1F676BE19BD","vfov":4.67}],"class":"HotspotPanoramaOverlay","useHandCursor":true,"id":"overlay_55EDA6D5_5BDF_8E83_41CB_680141264B9F","areas":["this.HotspotPanoramaOverlayArea_55F7C76E_5BDF_8F81_41D4_D28EAAF38517"],"enabledInVR":true},{"maps":[],"items":["this.HotspotPanoramaOverlayTextImage_549BF94C_5BDE_8381_41D0_4A81DF84DDB8"],"class":"HotspotPanoramaOverlay","useHandCursor":true,"id":"overlay_549CC94F_5BDE_839F_419C_9748F826415E","areas":["this.HotspotPanoramaOverlayArea_54AA599E_5BDE_8281_41C9_5ACE014C2B1D"],"data":{"label":"Texto"},"enabledInVR":true},{"maps":[],"items":[{"pitch":-1.45,"hfov":3.19,"distance":50,"yaw":-37.64,"class":"HotspotPanoramaOverlayImage","scaleMode":"fit_inside","data":{"label":"UBICACION-NARANJA"},"image":"this.res_4B0281B2_5BF3_8281_41CA_C53A01AABF23","vfov":3.95}],"class":"HotspotPanoramaOverlay","useHandCursor":true,"id":"overlay_49CEE77A_5BF3_8F81_41BC_46CD8D8166E7","areas":["this.HotspotPanoramaOverlayArea_4BD237F8_5BF3_8E81_41C5_DD824018C26F"],"data":{"label":"UBICACION-NARANJA"},"enabledInVR":true},{"maps":[],"items":["this.HotspotPanoramaOverlayTextImage_49C073D5_5BFE_8682_41D5_2FE00F31ECDD"],"class":"HotspotPanoramaOverlay","useHandCursor":true,"id":"overlay_49C3E3D6_5BFE_868E_41CF_AF6680673A6C","areas":["this.HotspotPanoramaOverlayArea_49DDD3EB_5BFE_8686_41D5_8C72159D0D83"],"data":{"label":"Texto"},"enabledInVR":true},{"maps":[],"items":[{"pitch":-0.87,"hfov":1.86,"distance":50,"yaw":-24,"class":"HotspotPanoramaOverlayImage","scaleMode":"fit_inside","data":{"label":"UBICACION-NARANJA"},"image":"this.res_4B0281B2_5BF3_8281_41CA_C53A01AABF23","vfov":2.15}],"class":"HotspotPanoramaOverlay","useHandCursor":true,"id":"overlay_4AB7A726_5BF3_8F8E_41C2_66A38CE31D2C","areas":["this.HotspotPanoramaOverlayArea_4A9B172C_5BF3_8F82_41B6_345A960F5CCB"],"data":{"label":"UBICACION-NARANJA"},"enabledInVR":true},{"maps":[],"items":["this.HotspotPanoramaOverlayTextImage_49C73D2D_5BF3_8382_41B8_41FF147F8338"],"class":"HotspotPanoramaOverlay","useHandCursor":true,"id":"overlay_49C7CD2E_5BF3_839E_41D5_340133B88B87","areas":["this.HotspotPanoramaOverlayArea_49A25D59_5BF3_8383_419F_C24A4134E8B7"],"data":{"label":"Texto"},"enabledInVR":true},{"maps":[],"items":[{"pitch":-0.42,"hfov":2.5,"distance":50,"yaw":-7.51,"class":"HotspotPanoramaOverlayImage","scaleMode":"fit_inside","data":{"label":"UBICACION-NARANJA"},"image":"this.res_4B0281B2_5BF3_8281_41CA_C53A01AABF23","vfov":1.85}],"class":"HotspotPanoramaOverlay","useHandCursor":true,"id":"overlay_4A35C8D5_5BF5_8283_41C3_CB0CA8FBCB12","areas":["this.HotspotPanoramaOverlayArea_4A0FC8E7_5BF5_828E_41D0_11CD244E192F"],"data":{"label":"UBICACION-NARANJA"},"enabledInVR":true},{"maps":[],"items":["this.HotspotPanoramaOverlayTextImage_4B2E00C9_5BF5_8283_41CD_C4EFB8E6DDBF"],"class":"HotspotPanoramaOverlay","useHandCursor":true,"id":"overlay_4B2870CA_5BF5_8281_41D2_A5811E713AAE","areas":["this.HotspotPanoramaOverlayArea_4AEE10E7_5BF5_828F_41D3_AF13A1856BD6"],"data":{"label":"Texto"},"enabledInVR":true},{"maps":[],"items":[{"pitch":-2.11,"hfov":3.53,"distance":50,"yaw":4.43,"class":"HotspotPanoramaOverlayImage","scaleMode":"fit_inside","data":{"label":"UBICACION-NARANJA"},"image":"this.res_4B0281B2_5BF3_8281_41CA_C53A01AABF23","vfov":2.25}],"class":"HotspotPanoramaOverlay","useHandCursor":true,"id":"overlay_4AFA097E_5BF7_827E_41D5_88C54DB22BE2","areas":["this.HotspotPanoramaOverlayArea_4A8CD99A_5BF7_8281_41BA_F8059A4EDF25"],"data":{"label":"UBICACION-NARANJA"},"enabledInVR":true},{"maps":[],"items":["this.HotspotPanoramaOverlayTextImage_49FAB070_5BF6_8181_41B7_E04B8912F841"],"class":"HotspotPanoramaOverlay","useHandCursor":true,"id":"overlay_49FA9071_5BF6_8183_41CB_0D91993AD5D0","areas":["this.HotspotPanoramaOverlayArea_49F2508A_5BF6_8281_41CA_76A8AAB51BB5"],"data":{"label":"Texto"},"enabledInVR":true},{"movements":[{"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","easing":"cubic_in","yawDelta":18.5},{"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","yawDelta":323},{"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","easing":"cubic_out","yawDelta":18.5}],"id":"sequence_4BCB15EB_5BFD_8287_41CC_2B08E73B2B03","class":"PanoramaCameraSequence"},{"data":{"hasPanoramaAction":true,"label":"UBICACION"},"maps":[],"items":[{"pitch":-0.06,"hfov":7.42,"distance":50,"yaw":-6.53,"class":"HotspotPanoramaOverlayImage","scaleMode":"fit_inside","data":{"label":"UBICACION"},"image":"this.res_4BB86614_5BD7_8181_41D5_A1F676BE19BD","vfov":8.29}],"class":"HotspotPanoramaOverlay","useHandCursor":true,"id":"overlay_4A521B6E_5BD6_8781_41C1_067D7E0492F8","areas":["this.HotspotPanoramaOverlayArea_4A5ABB79_5BD6_8782_41BF_D5E7ED3156B9"],"enabledInVR":true},{"maps":[],"items":["this.HotspotPanoramaOverlayTextImage_4A0DF6A0_5BD5_8E81_41D6_C2B65E102355"],"class":"HotspotPanoramaOverlay","useHandCursor":true,"id":"overlay_4A0A36A0_5BD5_8E82_41D0_F34E5BC2037B","areas":["this.HotspotPanoramaOverlayArea_49FA56B7_5BD5_8E8F_41B8_011D26F07FB6"],"data":{"label":"Texto"},"enabledInVR":true},{"id":"res_4BB86614_5BD7_8181_41D5_A1F676BE19BD","class":"ImageResource","levels":[{"height":119,"url":"media/res_4BB86614_5BD7_8181_41D5_A1F676BE19BD_0.webp","class":"ImageResourceLevel","width":119}]},{"click":"this.setPlayListSelectedIndex(this.mainPlayList, 1)","displayTooltipInTouchScreens":true,"id":"HotspotPanoramaOverlayArea_55F7C76E_5BDF_8F81_41D4_D28EAAF38517","class":"HotspotPanoramaOverlayArea","mapColor":"any"},{"distance":50,"class":"HotspotPanoramaOverlayImage","id":"HotspotPanoramaOverlayTextImage_549BF94C_5BDE_8381_41D0_4A81DF84DDB8","hfov":11.16,"pitch":-0.39,"image":{"class":"ImageResource","levels":["this.imlevel_5093A4B5_5C62_CD95_419A_196B1CC53DE8"]},"vfov":4.42,"yaw":12.33,"data":{"label":"Texto"}},{"id":"HotspotPanoramaOverlayArea_54AA599E_5BDE_8281_41C9_5ACE014C2B1D","class":"HotspotPanoramaOverlayArea","mapColor":"any","displayTooltipInTouchScreens":true},{"id":"res_4B0281B2_5BF3_8281_41CA_C53A01AABF23","class":"ImageResource","levels":[{"height":51,"url":"media/res_4B0281B2_5BF3_8281_41CA_C53A01AABF23_0.webp","class":"ImageResourceLevel","width":51}]},{"id":"HotspotPanoramaOverlayArea_4BD237F8_5BF3_8E81_41C5_DD824018C26F","class":"HotspotPanoramaOverlayArea","mapColor":"any","displayTooltipInTouchScreens":true},{"distance":50,"class":"HotspotPanoramaOverlayImage","id":"HotspotPanoramaOverlayTextImage_49C073D5_5BFE_8682_41D5_2FE00F31ECDD","hfov":12.76,"pitch":0.87,"image":{"class":"ImageResource","levels":["this.imlevel_509624CC_5C62_CDFB_4195_E0C5E25FF422"]},"vfov":1.81,"yaw":-37.02,"data":{"label":"Texto"}},{"id":"HotspotPanoramaOverlayArea_49DDD3EB_5BFE_8686_41D5_8C72159D0D83","class":"HotspotPanoramaOverlayArea","mapColor":"any","displayTooltipInTouchScreens":true},{"id":"HotspotPanoramaOverlayArea_4A9B172C_5BF3_8F82_41B6_345A960F5CCB","class":"HotspotPanoramaOverlayArea","mapColor":"any","displayTooltipInTouchScreens":true},{"distance":50,"class":"HotspotPanoramaOverlayImage","id":"HotspotPanoramaOverlayTextImage_49C73D2D_5BF3_8382_41B8_41FF147F8338","hfov":9.74,"pitch":0.13,"image":{"class":"ImageResource","levels":["this.imlevel_5095A4D3_5C62_CDEC_41D6_FACCFA236473"]},"vfov":2.52,"yaw":-24.13,"data":{"label":"Texto"}},{"id":"HotspotPanoramaOverlayArea_49A25D59_5BF3_8383_419F_C24A4134E8B7","class":"HotspotPanoramaOverlayArea","mapColor":"any","displayTooltipInTouchScreens":true},{"id":"HotspotPanoramaOverlayArea_4A0FC8E7_5BF5_828E_41D0_11CD244E192F","class":"HotspotPanoramaOverlayArea","mapColor":"any","displayTooltipInTouchScreens":true},{"distance":50,"class":"HotspotPanoramaOverlayImage","id":"HotspotPanoramaOverlayTextImage_4B2E00C9_5BF5_8283_41CD_C4EFB8E6DDBF","hfov":7.93,"pitch":0.74,"image":{"class":"ImageResource","levels":["this.imlevel_5095C4E4_5C62_CDAB_41B1_50D5F468B63C"]},"vfov":2.34,"yaw":-7.45,"data":{"label":"Texto"}},{"id":"HotspotPanoramaOverlayArea_4AEE10E7_5BF5_828F_41D3_AF13A1856BD6","class":"HotspotPanoramaOverlayArea","mapColor":"any","displayTooltipInTouchScreens":true},{"id":"HotspotPanoramaOverlayArea_4A8CD99A_5BF7_8281_41BA_F8059A4EDF25","class":"HotspotPanoramaOverlayArea","mapColor":"any","displayTooltipInTouchScreens":true},{"distance":50,"class":"HotspotPanoramaOverlayImage","id":"HotspotPanoramaOverlayTextImage_49FAB070_5BF6_8181_41B7_E04B8912F841","hfov":7.83,"pitch":-0.73,"image":{"class":"ImageResource","levels":["this.imlevel_509794F5_5C62_CD95_41D2_BC6D8ED18FBC"]},"vfov":2.43,"yaw":4.22,"data":{"label":"Texto"}},{"id":"HotspotPanoramaOverlayArea_49F2508A_5BF6_8281_41CA_76A8AAB51BB5","class":"HotspotPanoramaOverlayArea","mapColor":"any","displayTooltipInTouchScreens":true},{"click":"this.setPlayListSelectedIndex(this.mainPlayList, 0)","displayTooltipInTouchScreens":true,"id":"HotspotPanoramaOverlayArea_4A5ABB79_5BD6_8782_41BF_D5E7ED3156B9","class":"HotspotPanoramaOverlayArea","mapColor":"any"},{"distance":50,"class":"HotspotPanoramaOverlayImage","id":"HotspotPanoramaOverlayTextImage_4A0DF6A0_5BD5_8E81_41D6_C2B65E102355","hfov":17.91,"pitch":4.1,"image":{"class":"ImageResource","levels":["this.imlevel_50973506_5C62_CC77_41A1_6BC95D3BFECB"]},"vfov":3.5,"yaw":-6.33,"data":{"label":"Texto"}},{"id":"HotspotPanoramaOverlayArea_49FA56B7_5BD5_8E8F_41B8_011D26F07FB6","class":"HotspotPanoramaOverlayArea","mapColor":"any","displayTooltipInTouchScreens":true},{"height":100.32,"url":trans('imlevel_5093A4B5_5C62_CD95_419A_196B1CC53DE8.url'),"id":"imlevel_5093A4B5_5C62_CD95_419A_196B1CC53DE8","class":"ImageResourceLevel","width":253.9},{"height":40.97,"url":trans('imlevel_509624CC_5C62_CDFB_4195_E0C5E25FF422.url'),"id":"imlevel_509624CC_5C62_CDFB_4195_E0C5E25FF422","class":"ImageResourceLevel","width":290.4},{"height":57.1,"url":trans('imlevel_5095A4D3_5C62_CDEC_41D6_FACCFA236473.url'),"id":"imlevel_5095A4D3_5C62_CDEC_41D6_FACCFA236473","class":"ImageResourceLevel","width":221.66},{"height":53.15,"url":trans('imlevel_5095C4E4_5C62_CDAB_41B1_50D5F468B63C.url'),"id":"imlevel_5095C4E4_5C62_CDAB_41B1_50D5F468B63C","class":"ImageResourceLevel","width":180.46},{"height":55.11,"url":trans('imlevel_509794F5_5C62_CD95_41D2_BC6D8ED18FBC.url'),"id":"imlevel_509794F5_5C62_CD95_41D2_BC6D8ED18FBC","class":"ImageResourceLevel","width":178.15},{"height":78.92,"url":trans('imlevel_50973506_5C62_CC77_41A1_6BC95D3BFECB.url'),"id":"imlevel_50973506_5C62_CC77_41A1_6BC95D3BFECB","class":"ImageResourceLevel","width":407.61}],"watermark":false};
if (script['data'] == undefined)
    script['data'] = {};
script['data']['translateObjs'] = translateObjs, script['data']['createQuizConfig'] = function () {
    let a = {}, b = this['get']('data')['translateObjs'];
    for (const c in translateObjs) {
        if (!b['hasOwnProperty'](c))
            b[c] = translateObjs[c];
    }
    return a;
}, TDV['PlayerAPI']['defineScript'](script);
//# sourceMappingURL=script_device.js.map
})();
//Generated with v2026.1.2, Wed Dec 9 2026