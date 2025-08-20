/**
 * 视频播放器配置文件
 * 用户可以在这里自定义播放器的各种设置
 */

const PlayerConfig = {
    // 视频源配置
    video: {
        url: 'https://pub-e8523083c8924a28b923b63348d25886.r2.dev/page106_video.mp4',
        type: 'video/mp4', // 支持 mp4, webm, ogg
        preload: 'metadata', // metadata, auto, none
        poster: '', // 视频封面图片URL
    },
    
    // 播放器外观配置
    appearance: {
        theme: 'dark', // dark, light, custom
        primaryColor: '#ff6b6b', // 主色调
        secondaryColor: '#ff8e53', // 次要色调
        borderRadius: '12px', // 圆角大小
        shadow: '0 8px 32px rgba(0, 0, 0, 0.3)', // 阴影效果
    },
    
    // 自动播放配置
    autoplay: {
        enabled: false, // 是否启用自动播放
        muted: false, // 自动播放时是否静音
        fallback: true, // 如果自动播放失败，是否显示播放提示
    },
    
    // 控制栏配置
    controls: {
        show: false, // 是否显示控制栏
        autoHide: true, // 是否自动隐藏控制栏
        hideDelay: 3000, // 自动隐藏延迟（毫秒）
        showOnHover: true, // 鼠标悬停时显示
    },
    
    // 进度条配置
    progress: {
        show: false, // 是否显示进度条
        clickable: false, // 是否可点击跳转
        buffered: true, // 是否显示缓冲进度
        preview: true, // 是否显示预览缩略图
    },
    
    // 音量控制配置
    volume: {
        show: true, // 是否显示音量控制
        default: 100, // 默认音量（0-100）
        remember: true, // 是否记住用户设置的音量
    },
    
    // 全屏配置
    fullscreen: {
        enabled: true, // 是否启用全屏功能
        native: true, // 是否使用原生全屏API
    },
    
    // 键盘快捷键配置
    keyboard: {
        enabled: true, // 是否启用键盘快捷键
        shortcuts: {
            space: 'play/pause', // 空格键
            arrowLeft: 'rewind10', // 左箭头
            arrowRight: 'forward10', // 右箭头
            arrowUp: 'volumeUp', // 上箭头
            arrowDown: 'volumeDown', // 下箭头
            m: 'mute', // M键
            f: 'fullscreen', // F键
        }
    },
    
    // 断点续播配置
    resume: {
        enabled: true, // 是否启用断点续播
        storage: 'localStorage', // 存储方式：localStorage, sessionStorage
        expireHours: 24, // 进度保存过期时间（小时）
        minProgress: 5, // 最小保存进度（秒）
        prompt: true, // 是否显示续播提示
    },
    
    // 暂停覆盖层配置
    pauseOverlay: {
        enabled: true, // 是否启用暂停覆盖层
        delay: 2000, // 显示延迟（毫秒）
        image: 'assets/images/pause-cta.webp', // 覆盖层图片
        title: '继续观看重要信息', // 覆盖层标题
        description: '点击播放按钮继续了解这个惊人的发现', // 覆盖层描述
        buttonText: '继续播放', // 按钮文字
    },
    
    // CTA（行动号召）配置
    cta: {
        enabled: true, // 是否启用CTA功能
        triggers: [], // 清空定时触发，只在视频结束时显示
        completion: {
            enabled: true, // 视频结束时是否显示CTA
            message: 'Video ends - Take action now!',
            action: 'https://example.com/final-offer',
            buttonText: 'Buy Now',
        }
    },
    
    // 分析追踪配置
    analytics: {
        enabled: false, // 是否启用分析追踪
        events: {
            play: true, // 播放事件
            pause: true, // 暂停事件
            seek: true, // 跳转事件
            volume: true, // 音量变化事件
            fullscreen: true, // 全屏事件
            cta: true, // CTA点击事件
            completion: true, // 视频完成事件
        },
        // 自定义追踪函数
        track: function(event, data) {
            // 用户可以在这里集成自己的分析工具
            // 例如：Google Analytics, Facebook Pixel等
            console.log('Analytics Event:', event, data);
        }
    },
    
    // 错误处理配置
    error: {
        show: true, // 是否显示错误信息
        retry: true, // 是否显示重试按钮
        fallback: 'assets/images/video-error.jpg', // 错误时的备用图片
    },
    
    // 移动端优化配置
    mobile: {
        optimize: true, // 是否启用移动端优化
        touchGestures: true, // 是否启用触摸手势
        doubleTap: true, // 是否启用双击播放/暂停
        swipe: true, // 是否启用滑动调节音量/进度
    },
    
    // 无障碍配置
    accessibility: {
        enabled: true, // 是否启用无障碍功能
        ariaLabels: true, // 是否添加ARIA标签
        keyboardNavigation: true, // 是否启用键盘导航
        screenReader: true, // 是否支持屏幕阅读器
    },
    
    // 性能优化配置
    performance: {
        lazyLoad: true, // 是否启用懒加载
        preload: 'metadata', // 预加载策略
        bufferSize: 10, // 缓冲大小（秒）
        adaptiveQuality: false, // 是否启用自适应质量
    },
    
    // 自定义CSS类名
    classes: {
        container: 'marketing-video-player',
        video: 'main-video',
        controls: 'custom-controls',
        progress: 'progress-bar',
        overlay: 'pause-overlay',
        cta: 'cta-overlay',
        resume: 'resume-prompt',
    },
    
    // 国际化配置
    i18n: {
        language: 'en-US', // 语言设置
        texts: {
            play: 'Play',
            pause: 'Pause',
            mute: 'Mute',
            unmute: 'Unmute',
            fullscreen: 'Fullscreen',
            exitFullscreen: 'Exit Fullscreen',
            volume: 'Volume',
            time: 'Time',
            continue: 'Continue',
            close: 'Close',
            retry: 'Retry',
            loading: 'Loading...',
            error: 'Error',
            resumePrompt: 'Continue Watching?',
            resumeYes: 'Yes, Keep Going',
            resumeNo: 'Restart',
            continueWatching: 'Continue Watching Important Information',
            continueDescription: 'Click the play button to continue learning about this amazing discovery',
            continueButton: 'Continue Playing',
            limitedOffer: 'Limited Time Offer!',
            discountMessage: 'Get 50% off when you buy now',
            buyNow: 'Buy Now',
            later: 'Later',
            resumeTitle: 'Continue from where you left off?',
            resumeMessage: 'You watched until',
            resumeYesButton: 'Yes, Continue',
            resumeNoButton: 'Start Over',
            videoEnd: 'Video Ends - Take Action Now!',
            browserNotSupported: 'Your browser does not support video playback.'
        }
    }
};

// 导出配置
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PlayerConfig;
} else if (typeof window !== 'undefined') {
    window.PlayerConfig = PlayerConfig;
}
