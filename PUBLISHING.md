# 将 dsh-horus-fitness 发布到 DSH 插件市场（手动步骤）

## 结论先行

社区可视化市场（`dshmarket` / https://awesome-dsh-plugin.com ）并不直接收稿件，
它的插件列表来自精选 GitHub 仓库 **awesome-dsh-plugin/awesome-dsh-plugin**，
由其中 `data/plugins/<owner>__<repo>.yml` 生成 `plugins.json`。
因此「上架」= 向该仓库提一个 Pull Request（在列表里加一个文件即可，站点与市场会自动收录，通常一天内生效）。

> 官方 DeepSeek 市场只收录 DeepSeek 官方插件，社区插件请走下面这条通道。

## 一、准备一个可安装的公开仓库（前置）

1. 新建**公开** GitHub 仓库 `https://github.com/CMDHeiMao/dsh-horus-fitness`，把本目录内容推送到 `main` 分支。
   - 需满足（本插件已就绪）：`package.json` 声明非空 `dsh.bundle.patch`；
     `cordis.patch.yml` 在默认分支；含 `locale/en.json`、`locale/zh.json`、
     `LICENSE`、`README.md`、`icon.svg`。
2. （可选，推荐）仓库右侧 About → Topics 加一个 `dsh-plugin`，便于自动收录服务发现。
3. 提供安装源，二选一即可：
   - **发布到 npm（市场优先使用）**：`package.json` 的 `"private"` 已设为 `false`，直接
     `npm login`、`npm publish` 即可（包名 `dsh-horus-fitness`）；
   - **GitHub Release**：在 Releases 新建一个 Release，把打包产物
     `dsh-horus-fitness-1.3.0.tgz` 作为附件上传。

## 二、向 awesome-dsh-plugin 提交条目（必做）

1. Fork 仓库：https://github.com/awesome-dsh-plugin/awesome-dsh-plugin
2. **让 fork 的 main 与上游 main 同步**（否则 PR 会带上大量无关 commit）。
3. 新建分支，在 `data/plugins/` 下**只新增一个文件**：
   `CMDHeiMao__dsh-horus-fitness.yml`（已备好，见 `publish-ready/awesome-dsh-plugin/data/plugins/`）。
4. 文件内容：

```yaml
url: https://github.com/CMDHeiMao/dsh-horus-fitness
name: CMDHeiMao/dsh-horus-fitness
category: usage
description:
   en: 'A golden Eye of Horus widget for DeepSeek Harness with body metrics (BMI, body fat, exercise-bracketed daily intake, a daily calorie range and history), a recipe book with automatic energy in kJ and kcal, and a local notebook for dated plans with individual CNY expenses.'
   zh: '一款 DeepSeek Harness 金色荷鲁斯之眼挂件，提供身体测量（BMI、体脂率、按运动时长分档的每日摄入、每日热量范围与历史记录）、同时显示 kJ/kcal 的菜谱本，以及记录日期范围与单独人民币花销的记事簿。'
```

   `category` 常用取值：`ui` / `usage` / `theme` / `fun` / `tools` / `session` / `workflow` 等。
   规则要点：`url` 必须与 GitHub 仓库地址完全一致；`description.en` 必填，中英文描述均以句号结尾；
   描述若含英文冒号加空格（`: `）需用单引号包住；README 是自动生成的，**不要手改 README**。

5. 提交、推送，向 awesome-dsh-plugin 提 **Pull Request**（一条 PR 最多 3 个条目；**只新增自己那一个 YAML 文件**，不动别人的条目）。
6. CI 合并后，站点当日/次日生成 `plugins.json`，`dshmarket` 与 Discover 自动收录。

## 三、验证

- 生效后在市场搜索 `dsh-horus-fitness`，能搜到并一键安装，即为成功。

## 四、边界说明

- 已完成的：更名、功能实现、更新日志、本地打包 `dsh-horus-fitness-1.3.0.tgz`、
  npm/GitHub 仓库元数据（用户名 `CMDHeiMao`）以及可提交的目录 YAML 文件。
- 需要你本人操作的：GitHub 账号（建仓、fork、提 PR），可选 npm 账号（发布包）。
  这些涉及你的账号与凭据，我无法（也不应）代为执行。
