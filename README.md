# GrowthBeast · Search growth for online stores

Try an ecommerce SEO review with a fictional US jewelry store. Pick a search query, compare the page with the catalog, preview an edit and approve it in the simulation. Switch between English and 中文 at any step.

**Run locally** by opening [index.html](index.html) after downloading this repository. No account, installation or network connection is required. The hosted version uses the website link in the repository sidebar.

## Example review

| Query | Impressions | Clicks | CTR | Suggested action |
| --- | ---: | ---: | ---: | --- |
| rose quartz pendant | 4,800 | 72 | 1.5% | Include the stone and product type in the product title |
| amethyst rings | 3,200 | 128 | 4.0% | Name the collection to match its inventory |
| how to clean a silver chain | 2,000 | 40 | 2.0% | Lead the article with a concrete care tip |

All numbers are illustrative. The weighted CTR is 240 / 10,000 = 2.4%. These observations support a test, not a forecast. To measure a real change, compare equivalent time windows and check how the mix of queries changed.

## Architecture

```mermaid
flowchart TB
  GB[GrowthBeast] --> Demo[Public showcase]
  Demo --> Sample[Simulated data and interactive review]
  Demo --> Docs[Architecture and sample cases]
  Demo --> Inquiry[Public enterprise inquiries]
  GB --> Auth[Private workspace and project permissions]
  Auth --> Flow[Agent workflows and review]
  Flow --> Search[GSC and GA4]
  Flow --> Semrush
  Flow --> Shopify
  Flow --> Model[LLM API]
  Flow --> PostgreSQL
  Flow --> Worker[Background worker]
```

The public site contains only local fixtures, fixed editorial examples and in-memory state. Reloading clears the review. Scripts cannot make API requests under the page's content security policy. There is no authentication form or store connection. The private branch of the diagram describes a separate system whose integrations depend on authorization and deployment settings.

## Enterprise

Open **Issues → New issue** on this repository. Share your platform, market and the workflow you want to explore. Issues are public. Keep credentials, business records, private links and contact details out of the thread.

## 中文说明

这是使用虚构店铺的公开演示。选择查询词后，可核对商品事实、预览改写并模拟复核。刷新即可重置。演示不会调用商户服务，也不会写入店铺。企业咨询请在本仓库的 Issues 中提交公开问题，勿上传客户数据、密钥或内部文件。
