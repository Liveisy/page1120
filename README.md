# 营销视频播放器

一个专为营销活动设计的高级视频播放器，具有自定义皮肤、定时CTA、断点续播、暂停覆盖和智能自动播放等核心功能。

## 🚀 核心功能

### 1. 自定义播放器皮肤
- 替换浏览器默认控制条
- 统一美观的UI界面
- 播放/暂停、进度条、音量控制、全屏按钮
- 响应式设计，适配各种设备

### 2. 定时行为触发 (CTA)
- 在预设时间点显示行动号召
- 可自定义CTA内容和跳转链接
- 支持多个触发点
- 视频结束时的最终CTA

### 3. 断点续播
- 自动记录观看进度
- 24小时内保存进度
- 询问用户是否继续观看
- 支持从头开始选项

### 4. 暂停时内容覆盖
- 暂停2秒后显示覆盖层
- 自定义覆盖层内容和图片
- 引导用户继续观看

### 5. 智能自动播放
- 尝试带声音自动播放
- 被阻止时静音自动播放
- 用户交互后自动取消静音

### 6. 视频格式支持
- 支持MP4格式
- 支持HLS (.m3u8) 自适应码率
- 跨浏览器兼容性

## 📁 文件结构

```
assets/
├── css/
│   └── video-player.css          # 播放器样式文件
├── js/
│   ├── video-player.js           # 播放器核心功能
│   └── player-config.js          # 配置文件
└── images/
    └── pause-cta.webp            # 暂停覆盖层图片
```

## 🛠️ 安装和使用

### 1. 基本集成

在HTML文件中添加以下代码：

```html
<!-- 引入CSS -->
<link rel="stylesheet" href="assets/css/video-player.css">

<!-- 视频容器 -->
<div id="marketing-video-container"></div>

<!-- 引入JavaScript -->
<script src="assets/js/player-config.js"></script>
<script src="assets/js/video-player.js"></script>
```

### 2. 配置播放器

编辑 `assets/js/player-config.js` 文件来自定义播放器设置：

```javascript
const PlayerConfig = {
    // 视频源配置
    video: {
        url: 'https://your-video-url.mp4',
        type: 'video/mp4',
    },
    
    // CTA配置
    cta: {
        enabled: true,
        triggers: [
            {
                time: 30,
                message: '观看30秒后的CTA',
                action: 'https://your-offer-link.com',
                buttonText: '立即购买',
            }
        ]
    },
    
    // 其他配置...
};
```

## ⚙️ 配置选项

### 视频源配置
- `url`: 视频文件URL
- `type`: 视频类型 (mp4, webm, ogg)
- `preload`: 预加载策略
- `poster`: 视频封面图片

### 外观配置
- `theme`: 主题 (dark, light, custom)
- `primaryColor`: 主色调
- `secondaryColor`: 次要色调
- `borderRadius`: 圆角大小

### 自动播放配置
- `enabled`: 是否启用自动播放
- `muted`: 自动播放时是否静音
- `fallback`: 自动播放失败时的处理

### CTA配置
- `enabled`: 是否启用CTA功能
- `triggers`: CTA触发点数组
- `completion`: 视频结束时的CTA

### 断点续播配置
- `enabled`: 是否启用断点续播
- `storage`: 存储方式
- `expireHours`: 进度保存过期时间
- `prompt`: 是否显示续播提示

## 🎯 营销功能详解

### CTA触发机制
播放器会在视频播放到指定时间点时自动显示CTA覆盖层：

```javascript
triggers: [
    {
        time: 30,                    // 30秒时触发
        message: '限时优惠！',        // CTA消息
        action: 'https://offer.com', // 跳转链接
        buttonText: '立即购买',      // 按钮文字
        closeText: '稍后再说'        // 关闭按钮文字
    }
]
```

### 暂停覆盖层
当用户暂停视频超过2秒时，会显示自定义的覆盖层：

```javascript
pauseOverlay: {
    enabled: true,
    delay: 2000,                    // 显示延迟
    image: 'assets/images/pause-cta.webp',
    title: '继续观看重要信息',
    description: '点击播放按钮继续了解...',
    buttonText: '继续播放'
}
```

### 断点续播
自动保存用户观看进度，下次访问时提供续播选项：

```javascript
resume: {
    enabled: true,
    storage: 'localStorage',        // 存储方式
    expireHours: 24,               // 24小时内有效
    minProgress: 5,                // 最少观看5秒才保存
    prompt: true                   // 显示续播提示
}
```

## 📱 响应式设计

播放器完全响应式，支持：
- 桌面端 (1200px+)
- 平板端 (768px - 1199px)
- 手机端 (320px - 767px)

## ⌨️ 键盘快捷键

- `空格键`: 播放/暂停
- `左箭头`: 后退10秒
- `右箭头`: 前进10秒
- `上箭头`: 音量增加
- `下箭头`: 音量减少
- `M键`: 静音/取消静音
- `F键`: 全屏/退出全屏

## 🔧 自定义样式

可以通过修改 `assets/css/video-player.css` 来自定义播放器外观：

```css
.marketing-video-player {
    /* 自定义播放器容器样式 */
    border-radius: 12px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.progress-filled {
    /* 自定义进度条样式 */
    background: linear-gradient(90deg, #ff6b6b, #ff8e53);
}
```

## 📊 分析追踪

播放器支持事件追踪，可以集成各种分析工具：

```javascript
analytics: {
    enabled: true,
    track: function(event, data) {
        // 集成Google Analytics
        gtag('event', event, data);
        
        // 集成Facebook Pixel
        fbq('track', event, data);
    }
}
```

## 🐛 故障排除

### 自动播放不工作
- 确保视频设置为静音
- 检查浏览器自动播放策略
- 在用户交互后尝试播放

### 视频无法加载
- 检查视频URL是否正确
- 确认视频格式支持
- 检查CORS设置

### CTA不显示
- 确认CTA功能已启用
- 检查触发时间设置
- 查看浏览器控制台错误

## 📄 许可证

MIT License - 可自由使用和修改

## 🤝 贡献

欢迎提交Issue和Pull Request来改进这个播放器。

## 📞 支持

如有问题，请查看文档或提交Issue。
