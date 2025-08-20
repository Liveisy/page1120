/**
 * 高级视频播放器 - 营销优化版本
 * 功能：自定义皮肤、定时CTA、断点续播、暂停覆盖、智能自动播放
 */

class MarketingVideoPlayer {
    constructor(containerId, videoUrl, options = {}) {
        this.container = document.getElementById(containerId);
        this.videoUrl = videoUrl;
        this.options = {
            autoplay: true,
            muted: true,
            controls: true,
            width: '100%',
            height: 'auto',
            aspectRatio: '16:9',
            ...options
        };
        
        this.currentTime = 0;
        this.isPlaying = false;
        this.isMuted = true;
        this.ctaTriggers = [];
        this.pauseOverlay = null;
        this.resumePrompt = null;
        
        this.init();
    }
    
    init() {
        this.createPlayerHTML();
        this.setupEventListeners();
        this.loadSavedProgress();
        this.setupCTA();
        this.setupPauseOverlay();
        this.setupResumePrompt();
        this.attemptAutoplay();
    }
    
    createPlayerHTML() {
        // 获取配置
        const config = this.options.config || window.PlayerConfig || {};
        const progressConfig = config.progress || {};
        const volumeConfig = config.volume || {};
        const texts = config.i18n?.texts || {};
        
        this.container.innerHTML = `
            <div class="marketing-video-player" id="marketing-player">
                <div class="video-container">
                    <video 
                        id="main-video" 
                        preload="metadata"
                        playsinline
                        webkit-playsinline
                        x5-playsinline
                        x5-video-player-type="h5"
                        x5-video-player-fullscreen="true"
                    >
                        <source src="${this.videoUrl}" type="video/mp4">
                        ${texts.browserNotSupported || 'Your browser does not support video playback.'}
                    </video>
                    
                    <!-- 动画播放按钮 -->
                    <div class="animated-play-button" id="animated-play-btn">
                        <div class="play-button-inner">
                            <i class="fas fa-play"></i>
                        </div>
                    </div>
                    
                    <!-- 自定义控制栏 -->
                    <div class="custom-controls">
                        ${progressConfig.show !== false ? `
                        <div class="progress-container">
                            <div class="progress-bar">
                                <div class="progress-filled"></div>
                            </div>
                        </div>
                        ` : ''}
                        
                        <div class="controls-main">
                            <button class="play-pause-btn" title="${texts.play || 'Play'}/${texts.pause || 'Pause'}">
                                <i class="fas fa-play"></i>
                            </button>
                            
                            <div class="time-display">
                                <span class="current-time">0:00</span>
                                <span>/</span>
                                <span class="total-time">0:00</span>
                            </div>
                            
                            ${volumeConfig.show !== false ? `
                            <div class="volume-control">
                                <button class="mute-btn" title="${texts.mute || 'Mute'}/${texts.unmute || 'Unmute'}">
                                    <i class="fas fa-volume-up"></i>
                                </button>
                                <div class="volume-slider">
                                    <input type="range" min="0" max="100" value="100" class="volume-range">
                                </div>
                            </div>
                            ` : ''}
                            
                            <button class="fullscreen-btn" title="${texts.fullscreen || 'Fullscreen'}">
                                <i class="fas fa-expand"></i>
                            </button>
                        </div>
                    </div>
                    
                    <!-- 暂停覆盖层 -->
                    <div class="pause-overlay" style="display: none;">
                        <div class="overlay-content">
                            <img src="assets/images/pause-cta.webp" alt="Continue watching" class="pause-image">
                            <h3>${texts.continueWatching || 'Continue Watching Important Information'}</h3>
                            <p>${texts.continueDescription || 'Click the play button to continue learning about this amazing discovery'}</p>
                            <button class="resume-btn">${texts.continueButton || 'Continue Playing'}</button>
                        </div>
                    </div>
                    
                    <!-- CTA 触发区域 -->
                    <div class="cta-overlay" style="display: none;">
                        <div class="cta-content">
                            <h3>${texts.limitedOffer || 'Limited Time Offer!'}</h3>
                            <p>${texts.discountMessage || 'Get 50% off when you buy now'}</p>
                            <button class="cta-btn">${texts.buyNow || 'Buy Now'}</button>
                            <button class="cta-close">${texts.later || 'Later'}</button>
                        </div>
                    </div>
                    
                    <!-- 续播提示 -->
                    <div class="resume-prompt" style="display: none;">
                        <div class="resume-content">
                            <h3>${texts.resumeTitle || 'Continue from where you left off?'}</h3>
                            <p>${texts.resumeMessage || 'You watched until'} <span class="resume-time">0:00</span></p>
                            <div class="resume-buttons">
                                <button class="resume-yes">${texts.resumeYesButton || 'Yes, Continue'}</button>
                                <button class="resume-no">${texts.resumeNoButton || 'Start Over'}</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        this.video = this.container.querySelector('#main-video');
        this.controls = this.container.querySelector('.custom-controls');
        this.playPauseBtn = this.container.querySelector('.play-pause-btn');
        this.animatedPlayBtn = this.container.querySelector('#animated-play-btn');
        this.progressBar = this.container.querySelector('.progress-bar');
        this.progressFilled = this.container.querySelector('.progress-filled');
        this.currentTimeSpan = this.container.querySelector('.current-time');
        this.totalTimeSpan = this.container.querySelector('.total-time');
        this.muteBtn = this.container.querySelector('.mute-btn');
        this.volumeRange = this.container.querySelector('.volume-range');
        this.fullscreenBtn = this.container.querySelector('.fullscreen-btn');
        this.pauseOverlay = this.container.querySelector('.pause-overlay');
        this.ctaOverlay = this.container.querySelector('.cta-overlay');
        this.resumePrompt = this.container.querySelector('.resume-prompt');
    }
    
    setupEventListeners() {
        // 视频事件
        this.video.addEventListener('loadedmetadata', () => {
            this.updateTotalTime();
            this.checkResumePlayback();
        });
        
        this.video.addEventListener('timeupdate', () => {
            this.updateProgress();
            this.updateCurrentTime();
            this.saveProgress();
        });
        
        this.video.addEventListener('play', () => {
            this.isPlaying = true;
            this.updatePlayPauseButton();
            this.hidePauseOverlay();
        });
        
        this.video.addEventListener('pause', () => {
            this.isPlaying = false;
            this.updatePlayPauseButton();
            this.showPauseOverlay();
        });
        
        this.video.addEventListener('ended', () => {
            this.isPlaying = false;
            this.updatePlayPauseButton();
            this.showCompletionCTA();
        });
        
        // 添加视频元素点击事件 - 解决点击视频无法播放/暂停的问题
        this.video.addEventListener('click', () => {
            this.togglePlayPause();
        });
        
        // 动画播放按钮点击事件
        this.animatedPlayBtn.addEventListener('click', () => {
            this.togglePlayPause();
        });
        
        // 禁用右键菜单 - 解决禁止右键操作的问题
        this.video.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            return false;
        });
        
        // 为视频容器也禁用右键菜单，确保完全覆盖
        this.container.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            return false;
        });
        
        // 控制按钮事件
        this.playPauseBtn.addEventListener('click', () => {
            this.togglePlayPause();
        });
        
        // 进度条点击事件（根据配置决定是否启用）
        if (this.progressBar) {
            const config = this.options.config || window.PlayerConfig || {};
            const progressConfig = config.progress || {};
            
            if (progressConfig.clickable !== false) {
                this.progressBar.addEventListener('click', (e) => {
                    this.seekTo(e);
                });
            }
        }
        
        // 音量控制事件（根据配置决定是否启用）
        if (this.muteBtn) {
            this.muteBtn.addEventListener('click', () => {
                this.toggleMute();
            });
        }
        
        if (this.volumeRange) {
            this.volumeRange.addEventListener('input', (e) => {
                this.setVolume(e.target.value);
            });
        }
        
        this.fullscreenBtn.addEventListener('click', () => {
            this.toggleFullscreen();
        });
        
        // 键盘事件
        document.addEventListener('keydown', (e) => {
            this.handleKeyboard(e);
        });
        
        // 用户交互事件（用于取消静音）
        document.addEventListener('click', () => {
            this.handleUserInteraction();
        }, { once: true });
        
        // 暂停覆盖层事件
        this.pauseOverlay.querySelector('.resume-btn').addEventListener('click', () => {
            this.play();
        });
        
        // CTA 事件
        this.ctaOverlay.querySelector('.cta-btn').addEventListener('click', () => {
            this.handleCTAClick();
        });
        
        this.ctaOverlay.querySelector('.cta-close').addEventListener('click', () => {
            this.hideCTA();
        });
        
        // 续播提示事件
        this.resumePrompt.querySelector('.resume-yes').addEventListener('click', () => {
            this.resumeFromSaved();
        });
        
        this.resumePrompt.querySelector('.resume-no').addEventListener('click', () => {
            this.startFromBeginning();
        });
    }
    
    setupCTA() {
        // 清空定时CTA触发点，只在视频结束时显示
        this.ctaTriggers = [];
    }
    
    setupPauseOverlay() {
        // 暂停覆盖层已在HTML中创建
    }
    
    setupResumePrompt() {
        // 续播提示已在HTML中创建
    }
    
    attemptAutoplay() {
        // 不自动播放，显示动画播放按钮
        this.animatedPlayBtn.style.display = 'flex';
        this.isPlaying = false;
        this.updatePlayPauseButton();
    }
    
    handleUserInteraction() {
        if (this.isMuted && this.isPlaying) {
            this.video.muted = false;
            this.isMuted = false;
            this.updateMuteButton();
        }
    }
    
    togglePlayPause() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }
    
    play() {
        this.video.play();
    }
    
    pause() {
        this.video.pause();
    }
    
    seekTo(e) {
        const rect = this.progressBar.getBoundingClientRect();
        const pos = (e.clientX - rect.left) / rect.width;
        this.video.currentTime = pos * this.video.duration;
    }
    
    toggleMute() {
        this.video.muted = !this.video.muted;
        this.isMuted = this.video.muted;
        this.updateMuteButton();
    }
    
    setVolume(value) {
        this.video.volume = value / 100;
        if (value > 0 && this.isMuted) {
            this.video.muted = false;
            this.isMuted = false;
            this.updateMuteButton();
        }
    }
    
    toggleFullscreen() {
        if (!document.fullscreenElement) {
            this.container.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    }
    
    handleKeyboard(e) {
        switch(e.code) {
            case 'Space':
                e.preventDefault();
                this.togglePlayPause();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                this.video.currentTime -= 10;
                break;
            case 'ArrowRight':
                e.preventDefault();
                this.video.currentTime += 10;
                break;
            case 'ArrowUp':
                e.preventDefault();
                this.setVolume(Math.min(100, this.video.volume * 100 + 10));
                break;
            case 'ArrowDown':
                e.preventDefault();
                this.setVolume(Math.max(0, this.video.volume * 100 - 10));
                break;
            case 'KeyM':
                e.preventDefault();
                this.toggleMute();
                break;
            case 'KeyF':
                e.preventDefault();
                this.toggleFullscreen();
                break;
        }
    }
    
    updateProgress() {
        if (this.progressFilled) {
            const percent = (this.video.currentTime / this.video.duration) * 100;
            this.progressFilled.style.width = `${percent}%`;
        }
    }
    
    updateCurrentTime() {
        this.currentTimeSpan.textContent = this.formatTime(this.video.currentTime);
    }
    
    updateTotalTime() {
        this.totalTimeSpan.textContent = this.formatTime(this.video.duration);
    }
    
    updatePlayPauseButton() {
        const icon = this.playPauseBtn.querySelector('i');
        if (this.isPlaying) {
            icon.className = 'fas fa-pause';
            // 隐藏动画播放按钮
            this.animatedPlayBtn.style.display = 'none';
        } else {
            icon.className = 'fas fa-play';
            // 显示动画播放按钮
            this.animatedPlayBtn.style.display = 'flex';
        }
    }
    
    updateMuteButton() {
        if (this.muteBtn) {
            const icon = this.muteBtn.querySelector('i');
            if (icon) {
                if (this.isMuted) {
                    icon.className = 'fas fa-volume-mute';
                } else {
                    icon.className = 'fas fa-volume-up';
                }
            }
        }
    }
    
    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
    
    saveProgress() {
        if (this.video.currentTime > 5) { // 只保存观看超过5秒的进度
            localStorage.setItem('videoProgress', JSON.stringify({
                time: this.video.currentTime,
                timestamp: Date.now()
            }));
        }
    }
    
    loadSavedProgress() {
        const saved = localStorage.getItem('videoProgress');
        if (saved) {
            const progress = JSON.parse(saved);
            // 检查是否在24小时内
            if (Date.now() - progress.timestamp < 24 * 60 * 60 * 1000) {
                this.savedProgress = progress.time;
            } else {
                localStorage.removeItem('videoProgress');
            }
        }
    }
    
    checkResumePlayback() {
        if (this.savedProgress && this.savedProgress > 10) {
            this.showResumePrompt();
        }
    }
    
    showResumePrompt() {
        this.resumePrompt.querySelector('.resume-time').textContent = this.formatTime(this.savedProgress);
        this.resumePrompt.style.display = 'flex';
    }
    
    resumeFromSaved() {
        this.video.currentTime = this.savedProgress;
        this.resumePrompt.style.display = 'none';
        this.play();
    }
    
    startFromBeginning() {
        this.video.currentTime = 0;
        this.resumePrompt.style.display = 'none';
        localStorage.removeItem('videoProgress');
        this.play();
    }
    

    
    showCTA(trigger) {
        const config = this.options.config || window.PlayerConfig || {};
        const texts = config.i18n?.texts || {};
        
        // 更新CTA内容
        this.ctaOverlay.querySelector('h3').textContent = trigger.message;
        if (trigger.buttonText) {
            this.ctaOverlay.querySelector('.cta-btn').textContent = trigger.buttonText;
        }
        
        this.ctaOverlay.style.display = 'flex';
        this.pause();
    }
    
    hideCTA() {
        this.ctaOverlay.style.display = 'none';
        this.play();
    }
    
    handleCTAClick() {
        // 这里可以添加点击追踪或跳转逻辑
        console.log('CTA clicked:', this.currentTrigger?.action);
        this.hideCTA();
    }
    
    showPauseOverlay() {
        setTimeout(() => {
            if (!this.isPlaying) {
                this.pauseOverlay.style.display = 'flex';
            }
        }, 2000); // 暂停2秒后显示
    }
    
    hidePauseOverlay() {
        this.pauseOverlay.style.display = 'none';
    }
    
    showCompletionCTA() {
        // 视频结束时的CTA
        const config = this.options.config || window.PlayerConfig || {};
        const ctaConfig = config.cta || {};
        const completionConfig = ctaConfig.completion || {};
        
        // 检查是否启用视频结束CTA
        if (completionConfig.enabled !== false) {
            this.showCTA({
                message: completionConfig.message || "Video ends - Take action now!",
                action: completionConfig.action || "https://example.com/final-offer",
                buttonText: completionConfig.buttonText || "Buy Now"
            });
        }
    }
    
    showPlayPrompt() {
        // 显示播放提示（如果需要）
        console.log('Please click the play button to start watching');
    }
}

// 初始化播放器
document.addEventListener('DOMContentLoaded', function() {
    // 使用配置文件中的设置
    const config = window.PlayerConfig || {
        video: { url: 'https://pub-e8523083c8924a28b923b63348d25886.r2.dev/page106_video.mp4' },
        autoplay: { enabled: true, muted: true },
        controls: { show: true }
    };
    
    // 查找视频容器
    const videoContainer = document.getElementById('marketing-video-container');
    if (videoContainer) {
        // 创建播放器实例
        new MarketingVideoPlayer('marketing-video-container', config.video.url, {
            autoplay: config.autoplay.enabled,
            muted: config.autoplay.muted,
            controls: config.controls.show,
            config: config
        });
    }
});
