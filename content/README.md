# 修改档案内容

[`archives.json`](archives.json) 是页面与 TXT 下载共用的档案数据。修改内容无需编辑 TypeScript；`src/data.ts` 只保留类型和阵列位置映射。

## 文件结构

- `categories`：检索筛选器的五个分类，按显示顺序排列。“全部档案”由界面添加，无需填写。
- `columns`：三维阵列从左到右的五个分类。与 `categories` 包含相同名称，顺序可以不同。
- `records`：二十八份档案，按 `X-001` 至 `X-028` 排列。每个分类保持五到八份、各列数量均衡，同分类在数组中的顺序决定列内顺序。

| 字段                        | 内容                                                        |
| --------------------------- | ----------------------------------------------------------- |
| `id`                        | 稳定编号，用于收藏、定位和下载文件名                        |
| `title`、`en`               | 中文标题、英文标题                                          |
| `department`、`category`    | 领域、所属分类；分类须与上面的名称完全一致                  |
| `date`、`lead`、`clearance` | 时间、角色、访问范围；`RESTRICTED` 对应目录访问状态         |
| `abstract`                  | 摘要，建议 60–80 字                                         |
| `findings`                  | 至少一条要点记录，使用字符串数组                            |
| `source`                    | 延伸参考的完整 HTTP 或 HTTPS 链接                           |

以上字段均必填，文本不能只包含空白。所有内容按纯文本显示，不支持 Markdown 或 HTML；引号按 JSON 规则写为 `\"`，换行写为 `\n`。页面会转义 HTML 特殊字符，TXT 下载保留原文。闭源与私有项目只写可公开的名称、角色与脱敏描述。

## 修改与验证

1. 编辑 JSON 中对应档案的字段。修改分类名称时，同时更新 `categories`、`columns` 和各档案的 `category`。
2. 执行 `npm run export:archives`，校验数据并更新 `public/archives/` 中的下载文件。校验失败时不会写入任何下载文件。
3. 执行 `npm run check:content` 检查校验规则与下载一致性，再运行 `npm run build` 验证构建。将 JSON 与更新后的 TXT 一起提交。
4. 在 `npm run dev` 中查看标题、详情、检索和下载结果，尤其检查长标题与较长正文的实际布局。

`npm run dev` 启动前和 `npm run build` 构建前都会自动校验并导出。开发服务器运行期间，JSON 修改会更新页面；下载文件需再次执行 `npm run export:archives` 或重启开发服务器。

当前五列与阵列布局相连，各分类五到八份。校验会拒绝超出该范围或改变分类数量；调整这些数量需要另行修改阵列逻辑。不要通过交换或重编号档案改变顺序，以免已有收藏指向不同内容。

内容与校验分离的思路来自原项目 [@Tomahawkd 的 PR #3](https://github.com/LBEILC/RhineLabUI/pull/3)。
