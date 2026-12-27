{
  "Configuration": {
    "提醒": "配置文件在configuration文件夹内不存在的情况下会自动复制到app的configuration文件夹下，已存在就不会复制及覆盖，首次安装也就是无任何缓存数据的情况下才会读取配置文件，提示部分只读取一次，只读取一次，只读取一次！！！",

    "#1": "启动图片路径：支持本地路径、网络URL，或脚本地址（推荐放入 js/png、py/png；如 http://xx/ku9/js/png/xx.js）。脚本须返回 {\"url\":\"图片地址\"}",
    "loginPng": "http://zhong.wuaze.com/kutv/image-3.png",

    "#2": "退出图片路径：同 loginPng（本地/网络/脚本）；app 会先读磁盘缓存再后台刷新，避免每次闪默认图",
    "exitPng": "http://zhong.wuaze.com/kutv/exitPng2.png",

    "#3": "app升级配置文件路径",
    "updateUrl": "http://zhong.wuaze.com/kutv/update.js",

    "#4": "是否隐藏加载数据文字提示及动画；true=隐藏，false=显示",
    "hideLoginText": false,

    "#5": "启动数据提示文字",
    "loginText": "酷TV正在加载数据，请稍后...…",

    "#6": "启动加载文字颜色",
    "loginTextColor": "#FF70C439",

    "#7": "启动加载动画颜色",
    "progressBarColor": "#FF00BCD4",

    "#8": "网速及时间背景颜色",
    "speed_timeColor": "#26000000",

    "#9": "网速及时间背景圆角大小",
    "speed_timeRadius": 10,

    "#10": "数字选台字体颜色，默认清新绿",
    "selected_ChannelNumber_Color": "#FF70C439",

    "#11": "启动图停留时间，单位毫秒",
    "loginPng_Dwell_time": 200,

    "#12": "自定义背景色值（渐变色格式：色值1,色值2$渐变方向，单色一种即可，注意色值格式）",
    "渐变参数": "TOP_BOTTOM(上到下)；TR_BL(右上到左下)；RIGHT_LEFT(右到左)；BR_TL(右下到左上)；BOTTOM_TOP(下到上)；BL_TR(左下到右上)；LEFT_RIGHT(左到右)；TL_BR(左上到右下)",
    "CUSTOM_BACKGROUND_COLOR": "#036D80,#052D49$BL_TR",

    "#13": "右上角时间格式",
    "time_format": "HH:mm:ss",

    "#14": "倍速值设定(英文逗号隔开，共6个参数)，参数一：最小值；参数二：最大值；参数三：慢放步进；参数四：快放步进；参数五：快放二级步进；参数六：快放触发二级步进的阈值。",
    "Speed_value": "0.5,3,0.25,0.5,1,2",

    "#15": "自定义默认图标显示首字时的背景颜色色值（仅支持单色配置）；设置null或空字符为随机颜色（注意null和色值书写格式）",
    "icon_background_color": "#32FFFFFF",

    "====================================================":"====================================================",
    "#提示1": "以下设置（分割线内）为初始化配置（首次安装或清除数据时的默认设置），app第一次运行时的配置！之后运行不会生效！！！",
    "#播放器参数说明": "IJK/EXO/MPV 解码参数已移至 App 内「其他设置」对应项及管理页「解码参数」，不再在此配置",

    "#16": "预置列表URL(默认勾选首个并拉取)，多个||隔开，格式：地址$自定义名称。普通直链可写纯URL；Xtream/Stalker/网盘等请用json并带format，如{\"url\":\"http://host\",\"user\":\"u\",\"pass\":\"p\",\"format\":\"xtream\"}；format也可写type。网盘format=ftp/smb/webdav",
    "LIVE_URLS": "http://zhong.wuaze.com/kutv/default.txt$默认接口",

    "#17": "预置EPG URL(默认勾选首个)，多个||隔开，格式：地址$自定义名称。务必带解析类型format(或type)：XML / DIYP / SPTV。例：{\"url\":\"http://xxx/epg.xml\",\"format\":\"XML\"}$我的EPG；无format时按后缀猜测(.xml/.gz→XML，否则DIYP)",
    "EPG_URLS": "{\"url\":\"https://epg.zsdc.eu.org/t.xml\",\"format\":\"XML\"}$【节目单一】||{\"url\":\"http://epg.dy2.fun:5678\",\"format\":\"DIYP\"}$【节目单二】||{\"url\":\"https://diyp11.112114.xyz\",\"format\":\"DIYP\"}$【节目单三】||{\"url\":\"https://tv.mxdyeah.top/epgphp/index.php\",\"format\":\"DIYP\"}$【节目单四】||{\"url\":\"https://epg.pw/xmltv/epg_CN.xml.gz\",\"format\":\"XML\"}$【节目单八】||{\"url\":\"https://diyp020.112114.xyz\",\"format\":\"DIYP\"}$【节目单九】||{\"url\":\"https://epg.zbds.top\",\"format\":\"DIYP\"}$【节目单十】||{\"url\":\"http://epg.51zmt.top:8000/e.xml\",\"format\":\"XML\"}$【节目单12】",

    "#18": "预置JSON URL(默认不勾选)，多个使用双竖线||隔开，格式：地址$自定义名称",
    "LIVE_JSONS": null,

    "#19": "预置头部请求(默认勾选首个)，headers为json格式，多个使用双竖线||隔开，格式：地址$自定义名称",
    "HEADERS_URLS": null,

    "#20": "预置用户代理(默认勾选首个)，多个使用双竖线||隔开，格式：地址$自定义名称",
    "USER_AGENTS": "OKhttp/1.31 || Mozilla/5.0 || SYTV/1.6$预置SYTV/1.6",

    "#21": "解码方式；0=系统解码，1=IJK硬解，2=IJK软解，3=EXO硬解，4=EXO软解，5=MPV硬解，6=MPV软解，7=自动解码",
    "PLAY_TYPE": 3,

    "#22": "画面比例；0=默认，1=16:9，2=4:3，3=填充，4=原始，5=裁剪，6=电影",
    "PLAY_SCALE": 3,

    "#23": "超时换源，0=5s，1=10s，2=15s，3=20s，4=25s，5=30s",
    "LIVE_CONNECT_TIMEOUT": 0,

    "#24": "显示时间；true=显示，false=隐藏",
    "LIVE_SHOW_TIME": false,

    "#25": "显示网速；true=显示，false=隐藏",
    "LIVE_SHOW_NET_SPEED": false,

    "#26": "列表图标；true=显示，false=隐藏",
    "HIDE_Channel_LOGO": true,

    "#27": "底部图标；true=显示，false=隐藏",
    "HIDE_Bottom_LOGO": true,

    "#28": "关闭EPG；true=显示，false=隐藏",
    "CLOSE_EPG": false,

    "#29": "关闭收藏；true=显示，false=隐藏",
    "HIDE_FAVOR": false,

    "#30": "隐藏序号；true=显示，false=隐藏",
    "HIDE_NUMBER": false,

    "#31": "记忆解码；true=开启，false=关闭",
    "PL_MEMORYS_ET_SELECT": true,

    "#32": "换台反转；true=开启，false=关闭",
    "LIVE_CHANNEL_REVERSE": false,

    "#33": "跨选分组；true=开启，false=关闭",
    "LIVE_CROSS_GROUP": true,

    "#34": "关闭密码；true=开启，false=关闭",
    "LIVE_SKIP_PASSWORD": false,

    "#35": "画中画（后台小窗）；true=开启，false=关闭；与后台播放互斥",
    "PIC_IN_PIC": false,

    "#36": "后台播放（听电视）；true=开启，false=关闭；退后台继续播+通知栏控制；与画中画互斥",
    "BACKGROUND_PLAY": true,

    "#37": "开机启动；true=开启，false=关闭",
    "BOOT_START": false,

    "#38": "快速退出；true=开启，false=关闭",
    "QUICK_EXIT": false,

    "#39": "画面锁定；true=开启（切换源时保持最后一个画面，部分设备无效，画面渲染异常可尝试关闭），false=关闭（切换源黑屏一下）",
    "EYE_PROTECTION": true,

    "#40": "回放标识；true=显示，false=隐藏",
    "PLAYBACK_ID": true,

    "#41": "开启时移；true=开启，false=关闭",
    "TIME_SHIFT_ON": true,

    "#42": "渲染类型；0=texture，1=surface",
    "PLAY_RENDER": 1,

    "#43": "安全DNS选项；0=关闭，1=腾讯，2=阿里，3=360，4=Google，5=AdGuard，6=Quad9",
    "DOH_URL": 0,

    "#44": "主题类型；0-23选项（lite版不支持此选项）",
    "THEME_SELECT": 0,

    "#45": "回放方式；0=重新加载url更新进度，1=播放器seekTo更新进度",
    "PLAY_BACK_TYPE": 0,

    "#46": "断线重连；0=关闭重连，1=1秒后重连，2=3秒后重连，3=5秒后重连，4=10秒后重连，5=20秒后重连",
    "RECONNECT_INDEX": 0,

    "#47": "RTSP通道；0=TCP，1=UDP",
    "RTSP_TCP_SELECT": 0,

    "#48": "导航栏模式；0=滑动显示，1=一直显示，2=触摸显示",
    "NAVIGATION_SELECT": 0,

    "#49": "EPG展示；0=折叠展示，1=一直展示",
    "EPG_SHOW_TYPE_SELECT": 0,

    "#50": "界面大小（界面主题），负值比默认小、正值比默认大，范围：-6~6",
    "TEXT_SIZE": 0,

    "#51": "底部信息栏宽度（界面主题），负值比默认小、正值比默认大，范围：-6~6；信息面板风格二/三为全宽时无效",
    "BOTTOM_WIDTH": 0,

    "#52": "一级分类列宽偏移（界面主题），范围：-6~6",
    "LIST_COL_LARGE": 0,

    "#53": "二级分类列宽偏移（界面主题），范围：-6~6",
    "LIST_COL_GROUP": 0,

    "#54": "频道名称列宽偏移（界面主题），范围：-6~6",
    "LIST_COL_CHANNEL": 0,

    "#55": "EPG日期列宽偏移（界面主题），范围：-6~6",
    "LIST_COL_EPG_DATE": 0,

    "#56": "EPG列表列宽偏移（界面主题），范围：-6~6",
    "LIST_COL_EPG_LIST": 0,

    "#57": "设置一级列宽偏移（界面主题），范围：-6~6",
    "LIST_COL_SET1": 0,

    "#58": "设置二级列宽偏移（界面主题），范围：-6~6",
    "LIST_COL_SET2": 0,

    "#59": "设置子列表列宽偏移（界面主题），范围：-6~6",
    "LIST_COL_SET3": 0,

    "#60": "快捷菜单列宽偏移（界面主题），范围：-6~6，每档约 8dp",
    "LIST_COL_SHORTCUTS": 0,

    "#61": "竖屏一级/二级分类列宽偏移（界面主题），范围：-6~6，每档约 12dp",
    "LIST_COL_PORTRAIT_CAT": 0,

    "#62": "图标缓存开关；true=开启，false=关闭",
    "IMAGECACHE_SELECT": true,

    "#63": "脚本缓存；true=开启，false=关闭",
    "SCRIPT_CACHE": true,

    "#64": "记忆多源；true=开启，false=关闭",
    "MEMORYS_SOURCE": true,

    "#65": "记忆进度开关；true=开启，false=关闭",
    "MEMORYS_POSITION": false,

    "#66": "背景色系；0-23选项（23为自定义色系）",
    "BACKGROUND_THEME_SELECT": 1,

    "#67": "开机自启检测设置；true=开机获取ip后自启，false=开机直接自启",
    "BOOTRECEIVER_SET_SELECT": true,

    "#68": "快捷菜单显示开关；true=开启，false=关闭",
    "SHORTCUTS_MENU": false,

    "#69": "快捷菜单默认选项，多个以英文逗号隔开，填写的名称与快捷列表名称一致",
    "SHORTCUTS_MENU_SELECT": "多屏播放,频道录制,无线投屏,频道搜索,设置",

    "#70": "列表类型；0=传统分组（仅网络列表进行分组），1=列表分组（所有列表进行分组），2=二级分组模式1（所有分组显示二级分组），3=二级分组模式2（分组数小于1的隐藏二级分组）",
    "GROUP_PARS_SET_SELECT": 3,

    "#71": "遍历多源循环；true=开启，false=关闭",
    "PLAY_ALL_SOURCE": true,

    "#72": "分辨率显示样式；0=分辨率缩写，1=分辨率数字x数字",
    "RESOLUTION_MODE_SELECT": 1,

    "#73": "时移结束播放设置；0=时移结束自动刷新继续播放，1=回到直播",
    "TIME_SHIFT_MODE": 0,

    "#74": "是否显示videoFile文件夹下的本地视频列表；true=开启，false=关闭",
    "ENABLE_LOCAL_VIDEO": true,

    "#75": "是否显示musicFile文件夹下的本地音乐列表；true=开启，false=关闭",
    "ENABLE_LOCAL_MUSIC": true,

    "#76": "图标优先级，true=m3u获取图标优先级高于epg中获取图标，false=默认优先级",
    "M3U_LOGO_PRIORITY": false,

    "#77": "列表EPG详情显示；true=显示，false=隐藏（需EPG支持desc字段，移动端长按epg显示）",
    "EPG_DESC_SET": false,

    "#78": "底部信息栏EPG详情显示；true=显示，false=隐藏（需EPG支持desc字段）",
    "BOTTOM_DESC_SET": true,

    "#79": "图标默认样式；true=显示自定义背景频道首字，false=显示默认图片",
    "ICON_INITIAL_SET": true,

    "#80": "epg缓存路径设置，true=外部储存（部分设备可能会有出错），false=内部储存",
    "EPG_CACHE_PATH_SET": false,

    "#81": "是否在只播放音频的情况下显示固定壁纸，true=开启，false=关闭，系统解码下无效",
    "AUDIO_WAKKPAPER": true,

    "#82": "轨道记忆；true=按频道地址记住音轨/字幕，false=关闭（仅当次有效）",
    "TRACK_MEMORY": true,

    "#83": "推送频道后是否自动播放；true=推送后立即播放，false=只加入推送列表",
    "PUSH_AUTOPLAY": true,

    "#84": "webview风格，0=默认正常网页显示，1=隐藏网页内容，显示百分比，2=隐藏网页内容,显示黑屏",
    "WEBVIEW_LOADING": 0,

    "#85": "信息面板；0=风格一，1=风格二，2=风格三",
    "INFO_PANEL_STYLE": 2,

    "#86": "列表样式；0=悬浮，1=贴边",
    "LIST_UI_STYLE": 0,

    "#87": "屏保样式；0=动态（频谱律动），1=静态（音乐播放卡片）",
    "SCREENSAVER_STYLE": 0,

    "#88": "内置FCC；false=关。开且无全局地址、订阅也无?fcc=时不影响播放；有地址才走FCC",
    "FCC_ENABLED": false,

    "#89": "FCC全局服务器，格式 IP:端口；优先级低于分组FCC=，高于URL?fcc=",
    "FCC_SERVER": "",

    "#90": "FCC协议；0=telecom默认(中兴/烽火)，1=huawei；URL写fcc-type=telecom或fcc-type=huawei",
    "FCC_TYPE": 0,

    "#91": "全局RTSP本机代理；true=代理 false=直连；可被播放器覆盖",
    "PROXY_RTSP_GLOBAL": false,

    "#92": "全局RTP/UDP本机代理；FCC依赖此项或对应播放器强制代理",
    "PROXY_RTP_GLOBAL": false,

    "#93": "播放器覆盖；0=跟随全局 1=强制直连 2=强制代理（RTSP_EXO/IJK/MPV/SYS 与 RTP_* 同）",
    "PROXY_RTSP_EXO": 0,
    "PROXY_RTSP_IJK": 0,
    "PROXY_RTSP_MPV": 0,
    "PROXY_RTSP_SYS": 0,
    "PROXY_RTP_EXO": 0,
    "PROXY_RTP_IJK": 0,
    "PROXY_RTP_MPV": 0,
    "PROXY_RTP_SYS": 0,
    
    "#94": "屏幕方向；0=自动跟随系统，1=横屏，2=竖屏（默认横屏）；仅首次安装/清数据时生效，之后以 App 内设置为准",
    "SCREEN_ORIENTATION": 0,

    "=====================================================":"=====================================================",
    "#提示2": "以上设置（分割线内）为初始化配置（首次安装或清除数据时的默认设置），app第一次运行时的配置！之后运行不会生效！！！",
    
    "#100": "是否隐藏加载播放器上方居中跑马文字公告；true=隐藏，false=显示",
    "hidePaomaText": false,
    
    "#101": "播放器上方居中跑马文字公告",
    "PaomaText": "本软件仅供个人学习、交流与测试，请安装后自行评估是否继续使用。禁止将本软件用于商业售卖、收费服务，以及任何违法或侵权用途。用户自行添加、配置、播放的资源来源合法，并自行承担全部法律责任。严禁添加、传播、播放违法违规、淫秽暴力、侵权或未经授权的内容。严禁反编译、破解、二次打包后分发，或安装来源不明的篡改版本。"
",
    
    "#102": "跑马公告文字颜色",
    "PaomaTextColor": "#FF70C439",
    
    "#103": "跑马文字大小，单位sp，建议范围10-50",
    "PaomaTextSize": 18,
    
    "#104": "跑马公告文字停留时间，单位秒；内部自动换算为毫秒",
    "PaomaText_Dwell_time": 120,
    
    "#105": "是否隐藏台标图片；true=隐藏，false=显示",
    "hideTaibiaoPng": false,
    
    "#106": "台标图片路径：同 loginPng（本地/网络/脚本）；app 会先读磁盘缓存再后台刷新，避免每次闪默认图",
    "TaibiaoPng": "http://zhong.wuaze.com/kutv/taibiao3.png",
    
    "#107": "台标宽度设置",
    "TaibiaoPngWidth": 130,
    
    "#108": "台标高度设置",
    "TaibiaoPngHeight": 45,
    
    "#109": "自定义台标位置",
    "位置参数": "TR(右上)；BR(右下)；TL(左上)；BL(左下)",
    "CUSTOM_Taibiao": "TR",
    
    "#110": "是否隐藏html弹窗公告；true=隐藏，false=显示",
    "gonggao": false,

    "#111": "html公告弹窗",
    "gonggao_url": "http://zhong.wuaze.com/kutv/gonggao3.html",
    
    "#112": "html公告弹窗倒计时关闭，单位秒 （0）不启用自动关闭",
    "gonggao_time": "9"

  }
}
