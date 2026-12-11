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
      ]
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
