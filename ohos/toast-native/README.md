# @gycrosskit/toast-native

API 14–17 使用 showToast，提交前合并请求，已显示的提示由系统关闭。API 18 起可主动替换。

本轮构建将 `@kuikly-open/render` 固定为既有基线 `2.29.1`，避免安装时因范围解析升级 Renderer；厂商 SDK 与公开 API 不变。

HarmonyOS 短消息展示。本轮 HAR `1.0.4` 候选最低 HarmonyOS API14（5.0.2），target 保持 API22（6.0.2）；SDK、产物最低版本与消费尚待验证。

```sh
ohpm install @gycrosskit/toast-native@1.0.4
```

本轮 HAR 候选为 `1.0.4`，Git Pod 沿用 `native-1.0.2`；Maven 候选与渠道状态见 [根 README](../../README.md)。历史0.1.3轮次Registry查询/安装曾返回NOTFOUND；旧轮次仅文档更新且未重查 Registry，不能据旧记录声称当前可安装或仍审核。私有 OHPM 下载、安装与设备验收分别记录。共同KuiklyCompose Overlay不由此HAR绘制，功能/限制见[功能与平台差异](../../docs/功能与平台差异.md)。

```typescript
import { GycToastPresenter } from '@gycrosskit/toast-native';
GycToastPresenter.shared.show(context, '操作完成');
```

context 为主窗口已创建的 UIAbilityContext。文案由宿主本地化，不申请额外权限；无消息队列或交互。Kuikly 可注册 GycToastModule。openToast/closeToast 接口从 API 18 起提供，候选 HAR 的 compatible SDK 为 API14，不能由接口版本代算实际产物或设备验收。

[完整接入指南](https://github.com/gycrosskit/toast/blob/main/docs/接入指南.md) · [开发与验证](https://github.com/gycrosskit/toast/blob/main/docs/开发与验证.md) · [版本](https://github.com/gycrosskit/toast/releases) · [问题反馈](https://github.com/gycrosskit/toast/issues)。

Apache-2.0，见 [LICENSE](LICENSE)。
