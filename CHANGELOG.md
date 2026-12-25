# 更新记录

## 1.0.4

- HarmonyOS HAR 候选（未发布）。最低兼容版本调整为 HarmonyOS 5.0.2（API 14），目标版本保持 API 22。API 14–17 使用 showToast，提交前合并请求，已显示的提示由系统关闭。API 18 起可主动替换。

## 1.0.3 （HAR 候选，尚未发布）

- 最低 HarmonyOS 兼容版本降至 API20（6.0.0），target 保持 API22（6.0.2）；原生提示、替换与生命周期行为保持。
- 保留 dev 已有的 Renderer 精确 `2.29.1` 依赖，区别于旧 HAR 的 `^2.29.1` 范围，避免安装时隐式升级。
- Maven 与 iOS Git Pod 保持当前版本及发布状态；SDK、产物最低版本与精确消费须独立验证。

## 1.0.2（Maven 候选，尚未发布）

- Maven 默认版本、独立消费者及版本 guard 对齐现有 Native/HAR `1.0.2`，不重发 Native/HAR。
- 回流 main 的准确发布与接入说明，保留 dev 的 JDK 21；core、KuiklyCompose/runtime、原生 presenter 与生命周期合同保持。
- Maven Tag 同时提供现有 SPM presenter 源码；各渠道发布和精确消费分别验收，旧标签、归档与摘要不变。

## Native/HAR 1.0.2

- iOS Git Pod 使用 `native-1.0.2`，HAR/OHPM 使用 `har-1.0.2`；Maven 保留 `1.0.1`，不重发未修改的 KMP 产物。
- Renderer 版本由宿主选择：Pod 声明 `>= 2.29.1, < 3.0`，HAR 声明 `^2.29.1`；范围不代替实际消费验证。
- 旧 Tag/归档/摘要保持不变；发布与精确公开消费状态见对应 Release，设备验收单独记录。

## 1.0.1（未发布）

- Maven、iOS Pod 与 OHPM 的本轮配套候选改为 1.0.1，保留已发布 1.0.0 的 Tag、归档和摘要。
- 以最新合并 dev 的准确 SHA 重新执行 verify、package、release 和公开消费；历史收据不作为本轮通过。


## 1.0.0（历史准备与部分发布）

- Maven、iOS Pod 与 OHPM 统一版本为 1.0.0；同仓模块使用同版，Kuikly 配套保持 2.29.1。
- 本地源码/产物消费与设备、远程发布验收分别记录；不覆盖旧标签或修改历史发布字节。

## 0.2.0-rc.2（RC 准备，尚未发布）

- 修复公开 Native 消费在复制 Podfile.lock 前未创建 `ci-diagnostics`，导致 rc.1 在 Pod/Renderer 构建成功后提前退出的问题；从不存在日志目录的 fixture 覆盖此顺序。
- Maven 两产品与 12 个 publication 不变；Native Git Pod 继续固定 `0.1.6`、Renderer `2.28.0`、HAR `0.1.3`。
- 使用新不可变 RC 重新冻结真实归档；保留 rc.1 tag、归档与 checksum。远程源码 CI、公开 Maven、Android / Native 消费待本轮新证据。

## 0.2.0-rc.1（已发布，Native 公开消费未完成）

- 删除 `toast-cmp` 公开坐标和 `io.github.gycrosskit.toast.cmp` API；保留 `toast` / `toast-kuikly`，共 12 个 Maven publication、KuiklyCompose / runtime 与 native 接线。
- Git Pod `GycToastNative/Kuikly` 固定 tag / Pod `0.1.6`；HAR 保持 `0.1.3`；不重发未修改的原生产物。
- 完整归档、冻结 checksum、远程源码 CI 与精确公开消费须由真实发布收据确认，历史 tag / checksum 保持不变。
- 迁移与验证边界见 [RC 迁移说明](docs/RC迁移说明.md)。
