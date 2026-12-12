window.PAPER_MANIFEST = {
  "meta": {
    "title": {
      "zh-CN": "模板演示——请替换为论文准确标题",
      "en": "Template demonstration — replace with the exact paper title"
    },
    "shortTitle": {
      "zh-CN": "交互论文模板",
      "en": "Interactive paper template"
    },
    "authors": [
      "Demonstration only"
    ],
    "year": 2026,
    "doi": "",
    "languages": [
      "zh-CN",
      "en"
    ],
    "defaultLanguage": "en"
  },
  "theme": {
    "ink": "#f4f6f3",
    "accent": "#76e1cb",
    "atmosphere": [
      "#071014",
      "#142a31",
      "#60747b"
    ]
  },
  "chapters": [
    {
      "id": "opening",
      "label": {
        "zh-CN": "研究问题",
        "en": "Question"
      },
      "sceneIds": [
        "opening-01"
      ]
    },
    {
      "id": "history",
      "label": {
        "zh-CN": "研究历史",
        "en": "History"
      },
      "sceneIds": [
        "history-01"
      ]
    },
    {
      "id": "method",
      "label": {
        "zh-CN": "方法",
        "en": "Methods"
      },
      "sceneIds": [
        "method-01"
      ]
    },
    {
      "id": "result",
      "label": {
        "zh-CN": "结果",
        "en": "Results"
      },
      "sceneIds": [
        "result-01"
      ]
    },
    {
      "id": "discussion",
      "label": {
        "zh-CN": "讨论",
        "en": "Discussion"
      },
      "sceneIds": [
        "discussion-01"
      ]
    },
    {
      "id": "conclusion",
      "label": {
        "zh-CN": "结论",
        "en": "Conclusion"
      },
      "sceneIds": [
        "conclusion-01"
      ]
    }
  ],
  "scenes": [
    {
      "id": "opening-01",
      "chapterId": "opening",
      "kind": "opening",
      "eyebrow": {
        "zh-CN": "模板 / 开场",
        "en": "Template / Opening"
      },
      "title": {
        "zh-CN": "一篇论文，应当成为可探索的研究路径。",
        "en": "A paper should become an explorable research path."
      },
      "body": {
        "zh-CN": "这一页展示固定视口、场景切换与背景微动。生成真实网站时，请用论文的问题意识替换全部示例内容。",
        "en": "This scene demonstrates the fixed viewport, scene transitions, and ambient pointer motion. Replace all sample content with the paper's actual research question."
      },
      "sourceLabel": {
        "zh-CN": "模板演示，不代表真实研究",
        "en": "Template demonstration, not a scientific source"
      },
      "evidenceIds": [
        "demo-claim-01"
      ],
      "prompts": [
        {
          "id": "opening-prompt",
          "label": {
            "zh-CN": "让叙事从问题开始",
            "en": "Begin with the question"
          },
          "backgroundState": "resolve",
          "targetSceneId": "history-01"
        }
      ]
    },
    {
      "id": "history-01",
      "chapterId": "history",
      "kind": "history",
      "eyebrow": {
        "zh-CN": "引言 / 历史",
        "en": "Introduction / History"
      },
      "title": {
        "zh-CN": "历史不是年表，而是问题如何逐步显形。",
        "en": "History is how the question came into focus."
      },
      "body": {
        "zh-CN": "从引言中提取真正改变研究方向的假设、证据与争议。若缺少可靠日期，则使用观念演进而不是虚构时间线。",
        "en": "Extract the assumptions, evidence, and disputes that changed the research direction. When dates are unsupported, show conceptual progression instead of inventing a timeline."
      },
      "sourceLabel": {
        "zh-CN": "模板演示 · 真实页面应标注论文页码",
        "en": "Template demonstration · cite paper pages in a real site"
      },
      "evidenceIds": [
        "demo-claim-02"
      ],
      "prompts": [
        {
          "id": "history-prompt-01",
          "label": {
            "zh-CN": "旧假设出现裂缝",
            "en": "The old assumption fractures"
          },
          "backgroundState": "rupture"
        },
        {
          "id": "history-prompt-02",
          "label": {
            "zh-CN": "测量改变了问题",
            "en": "A measurement changes the question"
          },
          "backgroundState": "resolve",
          "targetSceneId": "method-01"
        }
      ],
      "media": {
        "type": "visualization",
        "variant": "timeline",
        "provenance": "editorial-synthesis",
        "provenanceLabel": {
          "zh-CN": "编辑性综合 · 根据引言组织",
          "en": "Editorial synthesis · organized from the Introduction"
        },
        "ariaLabel": {
          "zh-CN": "研究背景的三阶段概念时间线",
          "en": "Three-stage conceptual timeline of the research background"
        },
        "items": [
          {
            "id": "history-assumption",
            "marker": "01",
            "label": {
              "zh-CN": "初始假设",
              "en": "Initial assumption"
            },
            "kicker": {
              "zh-CN": "已知",
              "en": "Established"
            },
            "title": {
              "zh-CN": "一个简洁模型定义了早期问题",
              "en": "A simple model framed the early question"
            },
            "body": {
              "zh-CN": "用论文引言明确陈述的早期共识替换这段文字；不得补写引言未支持的因果关系。",
              "en": "Replace this with the early consensus explicitly described by the Introduction; do not add causal links the source does not support."
            },
            "source": {
              "zh-CN": "模板证据 · 引言历史节点",
              "en": "Template evidence · Introduction milestone"
            },
            "evidenceIds": [
              "demo-claim-02"
            ],
            "tone": "discovery"
          },
          {
            "id": "history-anomaly",
            "marker": "02",
            "label": {
              "zh-CN": "异常积累",
              "en": "Anomaly accumulates"
            },
            "kicker": {
              "zh-CN": "张力",
              "en": "Tension"
            },
            "title": {
              "zh-CN": "新证据暴露了模型无法解释的部分",
              "en": "New evidence exposed what the model could not explain"
            },
            "body": {
              "zh-CN": "视觉层级应让读者看到争议如何出现，同时保留反例、测量边界与不确定性。",
              "en": "The visual hierarchy should show how the dispute emerged while preserving counterexamples, measurement limits, and uncertainty."
            },
            "source": {
              "zh-CN": "模板证据 · 引言中的争议",
              "en": "Template evidence · dispute in the Introduction"
            },
            "evidenceIds": [
              "demo-claim-02"
            ],
            "tone": "tension"
          },
          {
            "id": "history-gap",
            "marker": "03",
            "label": {
              "zh-CN": "研究缺口",
              "en": "Research gap"
            },
            "kicker": {
              "zh-CN": "当前问题",
              "en": "Current question"
            },
            "title": {
              "zh-CN": "尚未解决的关系成为本研究入口",
              "en": "The unresolved relation becomes this study's entry point"
            },
            "body": {
              "zh-CN": "最后一个节点应清楚连接到本文的研究问题，而不是把时间线停在文献罗列。",
              "en": "The final node should connect directly to the paper's research question rather than ending as a list of citations."
            },
            "source": {
              "zh-CN": "模板证据 · 引言研究缺口",
              "en": "Template evidence · gap stated in the Introduction"
            },
            "evidenceIds": [
              "demo-claim-02"
            ],
            "tone": "synthesis"
          }
        ],
        "connections": [
          {
            "from": "history-assumption",
            "to": "history-anomaly",
            "relation": {
              "zh-CN": "受到挑战",
              "en": "challenged by"
            }
          },
          {
            "from": "history-anomaly",
            "to": "history-gap",
            "relation": {
              "zh-CN": "留下",
              "en": "leaves"
            }
          }
        ],
        "caption": {
          "zh-CN": "示范结构；真实页面中的每个节点必须对应证据账本或经过核验的历史文献。",
          "en": "Demonstration structure; every real node must map to the evidence ledger or a verified historical source."
        }
      }
    },
    {
      "id": "method-01",
      "chapterId": "method",
      "kind": "method",
      "eyebrow": {
        "zh-CN": "方法 / 设计",
        "en": "Methods / Design"
      },
      "title": {
        "zh-CN": "方法决定什么可以被看见。",
        "en": "Methods determine what can be seen."
      },
      "body": {
        "zh-CN": "把实验设计、样本、数据处理与分析路径拆成因果清晰的场景，而不是复制方法段落。",
        "en": "Turn design, samples, processing, and analysis into a causal sequence rather than copying the Methods section."
      },
      "sourceLabel": {
        "zh-CN": "模板演示 · 真实页面应映射证据账本",
        "en": "Template demonstration · map real claims to the evidence ledger"
      },
      "evidenceIds": [
        "demo-claim-03"
      ],
      "prompts": [
        {
          "id": "method-prompt",
          "label": {
            "zh-CN": "查看可交互结果图",
            "en": "Explore an interactive result"
          },
          "backgroundState": "resolve",
          "targetSceneId": "result-01"
        }
      ]
    },
    {
      "id": "result-01",
      "chapterId": "result",
      "kind": "figure",
      "eyebrow": {
        "zh-CN": "结果 / 图表",
        "en": "Results / Figure"
      },
      "title": {
        "zh-CN": "让图表保留数据空间。",
        "en": "Let the figure retain its data space."
      },
      "body": {
        "zh-CN": "鼠标位于图像上时，滚轮会围绕指针位置缩放；图像可缩小后拖到文字旁边，也可放大并跨越整个页面移动。鼠标移出图像后，滚轮立即恢复页面操作；右键切换经过校准的科学坐标，复位控制始终可见。",
        "en": "While the pointer is over the image, the wheel zooms around that exact point. Shrink and park the figure beside the prose, or enlarge and drag it across the page. Move off the image to restore page scrolling immediately; right-click toggles calibrated scientific coordinates, and reset remains visible."
      },
      "sourceLabel": {
        "zh-CN": "演示图，不代表论文数据",
        "en": "Demonstration figure, not paper data"
      },
      "evidenceIds": [
        "demo-claim-04"
      ],
      "media": {
        "type": "figure",
        "asset": "assets/demo-figure.svg",
        "alt": {
          "zh-CN": "一条上升后逐渐趋缓的演示曲线",
          "en": "An illustrative curve that rises and then plateaus"
        },
        "caption": {
          "zh-CN": "交互机制演示。生成真实网站时替换为论文原始高精度图。",
          "en": "Interaction demonstration. Replace with a high-fidelity source figure for a real paper."
        },
        "coordinateMode": "scientific",
        "zoom": {
          "min": 0.25,
          "max": 10
        },
        "calibration": {
          "plotRect": {
            "left": 0.12,
            "top": 0.15,
            "right": 0.94,
            "bottom": 0.833333
          },
          "x": {
            "min": 0,
            "max": 100,
            "scale": "linear",
            "unit": "%"
          },
          "y": {
            "min": 0,
            "max": 1,
            "scale": "linear",
            "unit": "a.u."
          }
        }
      }
    },
    {
      "id": "discussion-01",
      "chapterId": "discussion",
      "kind": "discussion",
      "eyebrow": {
        "zh-CN": "讨论 / 解释",
        "en": "Discussion / Interpretation"
      },
      "title": {
        "zh-CN": "把结果、解释与边界放在同一张证据图里。",
        "en": "Place results, interpretations, and limits in one evidence map."
      },
      "body": {
        "zh-CN": "讨论部分适合用机制链、竞争解释、证据强弱和限制条件来组织。图示必须区分论文直接报告的结果与编辑性综合。",
        "en": "Discussion can be organized as mechanism chains, competing interpretations, evidence strength, and boundary conditions. The visual must distinguish directly reported results from editorial synthesis."
      },
      "sourceLabel": {
        "zh-CN": "模板演示 · 真实页面应映射讨论段落与限制",
        "en": "Template demonstration · map real nodes to Discussion passages and limitations"
      },
      "evidenceIds": [
        "demo-claim-06"
      ],
      "media": {
        "type": "visualization",
        "variant": "evidence-map",
        "provenance": "editorial-synthesis",
        "provenanceLabel": {
          "zh-CN": "编辑性综合 · 不代表论文原图",
          "en": "Editorial synthesis · not a source-paper figure"
        },
        "ariaLabel": {
          "zh-CN": "讨论部分的证据、解释、替代解释与限制关系图",
          "en": "Relationship map of evidence, interpretation, alternative explanation, and limitation"
        },
        "items": [
          {
            "id": "discussion-evidence",
            "label": {
              "zh-CN": "观察证据",
              "en": "Observed evidence"
            },
            "kicker": {
              "zh-CN": "结果",
              "en": "Result"
            },
            "title": {
              "zh-CN": "先固定论文直接报告了什么",
              "en": "Anchor what the paper directly reports"
            },
            "body": {
              "zh-CN": "把结果、统计量和图表位置写清楚，避免让解释看起来像原始观测。",
              "en": "State the result, statistic, and figure location so interpretation cannot be mistaken for observation."
            },
            "source": {
              "zh-CN": "模板证据 · 结果与讨论",
              "en": "Template evidence · Results and Discussion"
            },
            "evidenceIds": [
              "demo-claim-06"
            ],
            "tone": "discovery"
          },
          {
            "id": "discussion-interpretation",
            "label": {
              "zh-CN": "主要解释",
              "en": "Primary interpretation"
            },
            "kicker": {
              "zh-CN": "作者主张",
              "en": "Author claim"
            },
            "title": {
              "zh-CN": "展示作者如何把证据连接到机制",
              "en": "Show how the authors connect evidence to mechanism"
            },
            "body": {
              "zh-CN": "只有论文明确提出时才画出因果箭头；否则使用关联、兼容或支持等更准确的关系。",
              "en": "Draw a causal arrow only when the paper makes that claim; otherwise use the more accurate relation: associated with, consistent with, or supports."
            },
            "source": {
              "zh-CN": "模板证据 · 讨论中的作者解释",
              "en": "Template evidence · author interpretation in Discussion"
            },
            "evidenceIds": [
              "demo-claim-06"
            ],
            "tone": "synthesis"
          },
          {
            "id": "discussion-alternative",
            "label": {
              "zh-CN": "替代解释",
              "en": "Alternative explanation"
            },
            "kicker": {
              "zh-CN": "竞争假设",
              "en": "Competing account"
            },
            "title": {
              "zh-CN": "让未被排除的解释保持可见",
              "en": "Keep unresolved alternatives visible"
            },
            "body": {
              "zh-CN": "如果论文比较了多种解释，应并列展示支持证据与反证，而不是只强调首选结论。",
              "en": "When the paper compares explanations, place supporting and conflicting evidence side by side instead of emphasizing only the preferred conclusion."
            },
            "source": {
              "zh-CN": "模板证据 · 讨论中的替代解释",
              "en": "Template evidence · alternative in Discussion"
            },
            "evidenceIds": [
              "demo-claim-06"
            ],
            "tone": "tension"
          },
          {
            "id": "discussion-limit",
            "label": {
              "zh-CN": "限制与边界",
              "en": "Limit and boundary"
            },
            "kicker": {
              "zh-CN": "不确定性",
              "en": "Uncertainty"
            },
            "title": {
              "zh-CN": "说明结论在何处停止成立",
              "en": "Show where the conclusion stops"
            },
            "body": {
              "zh-CN": "样本、测量、模型假设和未覆盖条件应成为图中的正式节点，而不是脚注。",
              "en": "Sample limits, measurement limits, model assumptions, and uncovered conditions should be first-class nodes rather than footnotes."
            },
            "source": {
              "zh-CN": "模板证据 · 限制与未解决问题",
              "en": "Template evidence · limitations and open questions"
            },
            "evidenceIds": [
              "demo-claim-06"
            ],
            "tone": "constraint"
          }
        ],
        "connections": [
          {
            "from": "discussion-evidence",
            "to": "discussion-interpretation",
            "relation": {
              "zh-CN": "支持但不自动证明",
              "en": "supports, but does not automatically prove"
            }
          },
          {
            "from": "discussion-alternative",
            "to": "discussion-interpretation",
            "relation": {
              "zh-CN": "竞争于",
              "en": "competes with"
            }
          },
          {
            "from": "discussion-limit",
            "to": "discussion-interpretation",
            "relation": {
              "zh-CN": "约束",
              "en": "constrains"
            }
          }
        ],
        "caption": {
          "zh-CN": "关系标签应使用论文实际支持的强度；不得把相关性改写为因果性。",
          "en": "Relationship labels must match the strength supported by the paper; never turn association into causation."
        }
      }
    },
    {
      "id": "conclusion-01",
      "chapterId": "conclusion",
      "kind": "conclusion",
      "eyebrow": {
        "zh-CN": "结论 / 综合",
        "en": "Conclusion / Synthesis"
      },
      "title": {
        "zh-CN": "结论说明证据抵达了哪里，也说明边界在哪里。",
        "en": "A conclusion shows where the evidence arrived—and where it stopped."
      },
      "body": {
        "zh-CN": "若论文没有结论章节，应把生成的总结明确标记为编辑性综合，并保留限制、不确定性与未解决问题。",
        "en": "If the paper has no conclusion section, label the generated summary as editorial synthesis and retain limitations, uncertainty, and open questions."
      },
      "sourceLabel": {
        "zh-CN": "模板演示，不代表作者结论",
        "en": "Template demonstration, not an author conclusion"
      },
      "evidenceIds": [
        "demo-claim-05"
      ],
      "prompts": []
    }
  ]
};
