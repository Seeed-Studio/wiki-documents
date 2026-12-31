# Local OpenClaw(Clawdbot) on reComputer Jetson with Ollama

URL: https://wiki.seeedstudio.com/local_openclaw_on_recomputer_jetson/

## Overview

OpenClaw is an agent framework that can work with either cloud LLMs or local models, depending on your deployment needs. Cloud models are convenient to start with: they require no local setup, offer a wide range of model choices, and are easy to scale. The tradeoffs are ongoing token costs, dependence on external services, and stricter constraints around data residency and connectivity. Local models avoid recurring API fees, keep data on-device, and continue to operate in offline or restricted networks. The tradeoffs are additional setup effort and the need to match model size to the device’s compute and storage limits. For edge robotics and long-running assistants, these advantages make local deployment a practical default. This wiki shows how to run OpenClaw on reComputer Jetson with Ollama to build a self‑contained AI control hub.

## What You Will Build

- A local Ollama runtime on Jetson
- OpenClaw Gateway and WebUI running on Jetson
- OpenClaw configured to use an Ollama model as the default LLM

## Supported Hardware

- reComputer Jetson series (e.g., reComputer Robotics J501X)
- NVMe SSD is recommended for faster model loading

> **NOTE**: This wiki uses [reComputer Robotics J5011](https://www.seeedstudio.com/reComputer-Mini-J501-Carrier-Board-with-GMSL-Bundle-for-Jetson-AGX-Orintm.html) for the demo, but other Jetson models are also supported. Ensure the Jetson device has at least 16GB of memory.

## Prerequisites

- reComputer Robotics J5011 with pre-installed Jetpack6.2
- A Discord Bot Token

 ![reComputer Jetson hardware overview showing ports and main components](https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hardware_overview.png.jpg)
 [**Get One Now 🖱️**](https://www.seeedstudio.com/reComputer-J4012-p-5586.html?qid=eyJjX3NlYXJjaF9xdWVyeSI6InJlQ29tcHV0ZXIgSjQwMTIiLCJjX3NlYXJjaF9yZXN1bHRfcG9zIjo0LCJjX3RvdGFsX3Jlc3VsdHMiOjUyLCJjX3NlYXJjaF9yZXN1bHRfdHlwZSI6IlByb2R1Y3QiLCJjX3NlYXJjaF9maWx0ZXJzIjoic3RvcmVDb2RlOltyZXRhaWxlcl0gJiYgcXVhbnRpdHlfYW5kX3N0b2NrX3N0YXR1czpbMV0ifQ%3D%3D)

> **INFO**: Please note that `Discord Bot Token` are not mandatory; you can also use other social software such as WhatsApp.

## Hardware Connection

> **NOTE**: Before getting started, please connect the Jetson device to the network and power supply, and make sure the network connection remains stable.

## Step 1: Install Ollama

Open a terminal window on Jetson device, run the follow command to install Ollama on Jetson:

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

Verify the local API is reachable:

```bash
curl http://localhost:11434/api/tags
```

If the output shows no errors, it means that Ollama has been installed correctly.

 ![Terminal output installing Ollama on reComputer Jetson](https://files.seeedstudio.com/wiki/reComputer-Jetson/clawdbot/install_ollama.png)

## Step 2: Pull a Local Model

Pull at least one model from Ollama. Example:

```bash
ollama pull qwen3-vl:2b
```

List installed models:

```bash
ollama list
```

 ![Ollama list output showing locally pulled model](https://files.seeedstudio.com/wiki/reComputer-Jetson/clawdbot/ollama_list.png)

## Step 3: Install OpenClaw (Clawdbot)

OpenClaw requires Node.js 22 or newer. Install it globally with npm:

```bash
curl -fsSL https://openclaw.ai/install.sh | bash
```

## Step 4: Configure OpenClaw

After the OpenClaw download is complete, it will automatically enter the configuration page. Please follow the instructions shown in the terminal window to configure OpenClaw.

> **DANGER**: The setup wizard page may not include an option to configure a local model. Don’t worry — we can directly modify the configuration file later. In the setup wizard, you can choose to skip the model configuration or temporarily set up a cloud-based model.

 ![OpenClaw configuration file edited for local Ollama model](https://files.seeedstudio.com/wiki/reComputer-Jetson/clawdbot/config.png)

If you see the page above, it means that OpenClaw has been successfully installed and configured. Next, we will proceed to set up the local model.

Open the `~/.openclaw/openclaw.json` file and add or modify the following configuration.

```json
{
  "agents": {
    "defaults": {
      "models": {"ollama":{}},
      "model": {"primary": "ollama/qwen3-vl:2b"}
    }
  },
  "models": {
    "providers": {
      "ollama":{
        "baseUrl": "http://127.0.0.1:11434/v1",
        "apiKey": "ollama-local",
        "api": "openai-completions",
        "models": [
          {
            "id": "qwen3-vl:2b",
            "name": "Qwen3 VL 2B",
            "reasoning": false,
            "input": ["text"],
            "cost": {
              "input": 0,
              "output": 0,
              "cacheRead": 0,
              "cacheWrite": 0
            },
            "contextWindow": 128000,
            "maxTokens": 8192
          }
        ]
      }
    }
  },
}
```

The complete configuration file is as follows:

<details>
<summary>~/.openclaw/openclaw.json</summary>

```json
{
  "messages": {
    "ackReactionScope": "group-mentions"
  },
  "agents": {
    "defaults": {
      "maxConcurrent": 4,
      "subagents": {
        "maxConcurrent": 8
      },
      "compaction": {
        "mode": "safeguard"
      },
      "workspace": "/home/seeed/.openclaw",
      "models": {
        "qwen-portal/coder-model": {
          "alias": "qwen"
        },
        "qwen-portal/vision-model": {},
        "ollama":{}
      },
      "model": {
        "primary": "ollama/qwen3-vl:2b"
      }
    }
  },
  "gateway": {
    "mode": "local",
    "auth": {
      "mode": "token",
      "token": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
    },
    "port": 18789,
    "bind": "loopback",
    "tailscale": {
      "mode": "off",
      "resetOnExit": false
    }
  },
  "plugins": {
    "entries": {
      "qwen-portal-auth": {
        "enabled": true
      },
      "discord": {
        "enabled": true
      }
    }
  },
  "models": {
    "providers": {
      "qwen-portal": {
        "baseUrl": "https://portal.qwen.ai/v1",
        "apiKey": "qwen-oauth",
        "api": "openai-completions",
        "models": [
          {
            "id": "coder-model",
            "name": "Qwen Coder",
            "reasoning": false,
            "input": [
              "text"
            ],
            "cost": {
              "input": 0,
              "output": 0,
              "cacheRead": 0,
              "cacheWrite": 0
            },
            "contextWindow": 128000,
            "maxTokens": 8192
          },
          {
            "id": "vision-model",
            "name": "Qwen Vision",
            "reasoning": false,
            "input": [
              "text",
              "image"
            ],
            "cost": {
              "input": 0,
              "output": 0,
              "cacheRead": 0,
              "cacheWrite": 0
            },
            "contextWindow": 128000,
            "maxTokens": 8192
          }
        ]
      },
      "ollama":{
        "baseUrl": "http://127.0.0.1:11434/v1",
        "apiKey": "ollama-local",
        "api": "openai-completions",
        "models": [
          {
            "id": "qwen3-vl:2b",
            "name": "Qwen3 VL 2B",
            "reasoning": false,
            "input": ["text"],
            "cost": {
              "input": 0,
              "output": 0,
              "cacheRead": 0,
              "cacheWrite": 0
            },
            "contextWindow": 128000,
            "maxTokens": 8192
          }
        ]
      }
    }
  },
  "auth": {
    "profiles": {
      "qwen-portal:default": {
        "provider": "qwen-portal",
        "mode": "oauth"
      }
    }
  },
  "channels": {
    "discord": {
      "enabled": true,
      "token": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      "groupPolicy": "open"
    }
  },
  "skills": {
    "install": {
      "nodeManager": "npm"
    }
  },
  "wizard": {
    "lastRunAt": "2026-02-02T06:19:11.256Z",
    "lastRunVersion": "2026.1.30",
    "lastRunCommand": "onboard",
    "lastRunMode": "local"
  },
  "meta": {
    "lastTouchedVersion": "2026.1.30",
    "lastTouchedAt": "2026-02-02T06:19:11.282Z"
  }
}
```

</details>

## Step 5: reStart OpenClaw Services

Run the restart command:

```bash
openclaw gateway restart
```

## Step 6: Open WebUI and Verify

Open the WebUI in jetson browser:

```text
http://127.0.0.1:18789/
```

 ![OpenClaw WebUI chat interface verifying local model response](https://files.seeedstudio.com/wiki/reComputer-Jetson/clawdbot/web_ui.png)

If the page does not load, check that the Gateway is running.

> **DANGER**: If you keep seeing an “unable to access” error when opening the WebUI, it may be because the access token is enabled. You can find the WebUI token in the configuration file and append it to the WebUI URL when accessing it. `http://127.0.0.1:18789/?token=...`

## Effect Demonstration

The good news is that we have successfully run OpenClaw using low-power local computing (Jetson). The bad news is that the performance of the local model has not met expectations.

This may be due to my configuration parameters or prompt settings not being properly tuned. I believe that by adjusting OpenClaw’s working parameters, we can further optimize the performance of the local model.

If you are also interested in this project, try deploying it now!

## References

- [https://docs.openclaw.ai/](https://docs.openclaw.ai/)
- [https://docs.openclaw.ai/providers/ollama](https://docs.openclaw.ai/providers/ollama)
- [https://ollama.com/](https://ollama.com/)
- [https://wiki.seeedstudio.com/ai_robotics_recomputer_j501_robotics_getting_started/](https://wiki.seeedstudio.com/ai_robotics_recomputer_j501_robotics_getting_started/)

## Resources

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
