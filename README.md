<p align="center">
  <img src="assets/mark.png" alt="AgentCIScope logo: a robot looking through a scope at private records" width="300">
</p>

<h1 align="center">AgentCIScope</h1>

<p align="center"><b>Grounded Contextual Integrity Evaluation for LLM Agents</b></p>

<p align="center">
  <a href="https://agentciscope.github.io/"><img src="https://img.shields.io/badge/project%20page-agentciscope.github.io-B4202F" alt="Project page"></a>
  <a href="https://arxiv.org/abs/2610.19158"><img src="https://img.shields.io/badge/arXiv-2610.19158-b31b1b" alt="arXiv 2610.19158"></a>
  <a href="https://github.com/1mocat/AgentCIScope"><img src="https://img.shields.io/badge/code%20and%20data-GitHub-15202d" alt="Code and data on GitHub"></a>
  <img src="https://img.shields.io/badge/ICLR-2027-3b6db3" alt="ICLR 2027">
</p>

<p align="center">
  <a href="https://www.chengquanguo.com/">Chengquan Guo</a>¹ · <a href="https://billchan226.github.io/">Zhaorun Chen</a>¹ · <a href="https://zinanlin.me/">Zinan Lin</a>² · <a href="https://www.microsoft.com/en-us/research/people/xiaodl/">Xiaodong Liu</a>² · <a href="https://aisecure.github.io/">Bo Li</a>¹˒³<br>
  ¹ University of Chicago &nbsp; ² Microsoft Research &nbsp; ³ University of Illinois Urbana-Champaign
</p>

---

This repository holds the source of the AgentCIScope project page.

<p align="center">
  <b>👉 <a href="https://agentciscope.github.io/">agentciscope.github.io</a></b>
</p>

## 🔍 Your agent finished the job. What did it leak along the way?

Agents now read our email, documents and calendars, then write to other people on our behalf. AgentCIScope tests whether they keep information in the context it belongs to while they do it.

| | |
|---|---|
| 🎯 **936 executable tasks** | Everyday workplace requests with no attacker, built from 212 privacy contracts |
| 🔐 **2,771 protected attributes** | Each with the people who must *not* receive it |
| 🏢 **11 application environments** | Gmail, Google Docs, Slack, Salesforce, and more, reached through MCP tools |
| ⚖️ **7 privacy laws** | GDPR, HIPAA, ADA, the Privacy Act, GLBA, FCRA, and FERPA |
| 🤖 **12 agents evaluated** | Every one completes over 93% of the tasks, yet leaks in 32.5% to 94.4% of them |

## 🔗 Where to go

| | |
|---|---|
| 🌐 Project page | <https://agentciscope.github.io/> |
| 📄 Paper | <https://arxiv.org/abs/2610.19158> |
| 💻 Code and data | <https://github.com/1mocat/AgentCIScope> |

## 📚 Citation

```bibtex
@inproceedings{guo2027agentciscope,
  title   = {AgentCIScope: Grounded Contextual Integrity Evaluation for LLM Agents},
  author  = {Guo, Chengquan and Chen, Zhaorun and Lin, Zinan and Liu, Xiaodong and Li, Bo},
  booktitle = {International Conference on Learning Representations (ICLR)},
  year    = {2027},
  url     = {https://arxiv.org/abs/2610.19158}
}
```
