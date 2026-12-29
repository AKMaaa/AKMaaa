package main

// 配色。README の RPG / ピクセルナイト調に合わせる。
const (
	colorBG    = "#07070C"
	colorPanel = "#101018"
	colorPink  = "#FF2D95"
	colorCyan  = "#2DE2E6"
	colorCream = "#E8E0D0"
	colorText  = "#F4F0F7"
	colorMuted = "#9A93A5"
	colorTrack = "#1E1E2A"
	colorSlot  = "#0B0B12"
)

// langColors は GitHub linguist に近い言語色。無い言語は colorFor が名前から決める。
var langColors = map[string]string{
	"TypeScript":       "#3178c6",
	"JavaScript":       "#f1e05a",
	"Python":           "#3572A5",
	"Java":             "#b07219",
	"Go":               "#00ADD8",
	"Rust":             "#dea584",
	"C":                "#555555",
	"C++":              "#f34b7d",
	"C#":               "#178600",
	"Swift":            "#F05138",
	"Kotlin":           "#A97BFF",
	"Ruby":             "#701516",
	"PHP":              "#4F5D95",
	"HTML":             "#e34c26",
	"CSS":              "#563d7c",
	"SCSS":             "#c6538c",
	"Vue":              "#41b883",
	"Svelte":           "#ff3e00",
	"Shell":            "#89e051",
	"Dockerfile":       "#384d54",
	"Makefile":         "#427819",
	"Astro":            "#ff5a03",
	"MDX":              "#fcb32c",
	"Markdown":         "#083fa1",
	"JSON":             "#292929",
	"YAML":             "#cb171e",
	"Toml":             "#9c4221",
	"SQL":              "#e38c00",
	"GraphQL":          "#e10098",
	"Dart":             "#00B4AB",
	"Lua":              "#000080",
	"R":                "#198CE7",
	"Scala":            "#c22d40",
	"Haskell":          "#5e5086",
	"Elixir":           "#6e4a7e",
	"Zig":              "#ec915c",
	"Nix":              "#7e7eff",
	"TeX":              "#3D6117",
	"Jupyter Notebook": "#DA5B0B",
}

// domainOf は言語ごとの主な分野。1言語は1分野だけに数える。
var domainOf = map[string]string{
	"JavaScript":       "Frontend",
	"TypeScript":       "Frontend",
	"HTML":             "Frontend",
	"CSS":              "Frontend",
	"SCSS":             "Frontend",
	"Sass":             "Frontend",
	"Less":             "Frontend",
	"Stylus":           "Frontend",
	"Vue":              "Frontend",
	"Svelte":           "Frontend",
	"Astro":            "Frontend",
	"MDX":              "Frontend",
	"Handlebars":       "Frontend",
	"PHP":              "Backend",
	"Python":           "Backend",
	"Ruby":             "Backend",
	"Go":               "Backend",
	"Java":             "Backend",
	"C#":               "Backend",
	"Perl":             "Backend",
	"Hack":             "Backend",
	"Elixir":           "Backend",
	"Scala":            "Backend",
	"Dart":             "Mobile",
	"Kotlin":           "Mobile",
	"Swift":            "Mobile",
	"Objective-C":      "Mobile",
	"Dockerfile":       "CI / DevOps",
	"Shell":            "CI / DevOps",
	"PowerShell":       "CI / DevOps",
	"Makefile":         "CI / DevOps",
	"CMake":            "CI / DevOps",
	"YAML":             "CI / DevOps",
	"YML":              "CI / DevOps",
	"Nix":              "CI / DevOps",
	"Jupyter Notebook": "Data / ML",
	"R":                "Data / ML",
	"MATLAB":           "Data / ML",
	"PLpgSQL":          "Data / ML",
	"SQL":              "Data / ML",
	"C":                "Systems",
	"C++":              "Systems",
	"Rust":             "Systems",
	"Zig":              "Systems",
	"TeX":              "Research / Docs",
	"Markdown":         "Research / Docs",
	"Processing":       "Creative",
	"Prolog":           "Other",
}

// domainColors は分野ごとの色。
var domainColors = map[string]string{
	"Frontend":        "#38BDF8",
	"Backend":         "#FF2D95",
	"Mobile":          "#A855F7",
	"CI / DevOps":     "#22C55E",
	"Data / ML":       "#FF9F1C",
	"Systems":         "#2DE2E6",
	"Research / Docs": "#EAB308",
	"Creative":        "#F472B6",
	"Other":           "#9A93A5",
}

// domainGlyph は分野ごとの2文字アイコン。
var domainGlyph = map[string]string{
	"Frontend":        "FE",
	"Backend":         "BE",
	"Mobile":          "MO",
	"CI / DevOps":     "CI",
	"Data / ML":       "ML",
	"Systems":         "SY",
	"Research / Docs": "RD",
	"Creative":        "CR",
	"Other":           "OT",
}

// skillIcons は言語名から skillicons.dev の slug への対応。
var skillIcons = map[string]string{
	"TypeScript": "ts",
	"JavaScript": "js",
	"Python":     "py",
	"Java":       "java",
	"Go":         "go",
	"Rust":       "rust",
	"C":          "c",
	"C++":        "cpp",
	"C#":         "cs",
	"Swift":      "swift",
	"Kotlin":     "kotlin",
	"Ruby":       "ruby",
	"PHP":        "php",
	"HTML":       "html",
	"CSS":        "css",
	"SCSS":       "sass",
	"Vue":        "vue",
	"Svelte":     "svelte",
	"Shell":      "bash",
	"Dockerfile": "docker",
	"Astro":      "astro",
	"Markdown":   "md",
	"YAML":       "githubactions",
	"SQL":        "postgres",
	"GraphQL":    "graphql",
	"Dart":       "dart",
	"Lua":        "lua",
	"R":          "r",
	"Scala":      "scala",
	"Haskell":    "haskell",
	"Elixir":     "elixir",
	"Zig":        "zig",
	"Nix":        "nix",
}

// aiSignals は依存マニフェストから AI SDK を見つけるための文字列。並び順は同数時の表示順になる。
var aiSignals = []struct {
	label   string
	needles []string
}{
	{"Gemini", []string{"@google/generative-ai", "@google/genai", "google-generativeai", "google.generativeai", "generativelanguage.googleapis.com", "gemini-1.", "gemini-2.", "models/gemini"}},
	{"OpenAI", []string{"\"openai\"", "'openai'", "openai>=", "openai==", "@openai/", "langchain-openai", "ChatOpenAI", "from openai", "import openai"}},
	{"Claude / Anthropic", []string{"anthropic", "@anthropic-ai", "ChatAnthropic", "claude-3", "claude-sonnet"}},
	{"LangChain", []string{"langchain", "@langchain/"}},
	{"LangGraph", []string{"langgraph", "@langchain/langgraph"}},
	{"Vercel AI SDK", []string{"\"ai\":", "'ai':", "@ai-sdk/", "from \"ai\"", "from 'ai'"}},
	{"LlamaIndex", []string{"llama-index", "llama_index", "llamaindex"}},
	{"Hugging Face", []string{"transformers", "huggingface_hub", "@huggingface/"}},
	{"Ollama", []string{"ollama", "langchain-ollama"}},
	{"Cohere", []string{"cohere", "@cohere"}},
	{"Mistral", []string{"mistralai", "@mistralai"}},
}

var manifestFiles = []string{"package.json", "requirements.txt", "pyproject.toml", "Pipfile", "composer.json"}

// hardwareWeapons は「ぶき」。GitHub からは分からないので手で書く。
var hardwareWeapons = []gear{
	{"MacBook Pro", "main rig", 99},
	{"Windows", "dual boot", 70},
	{"Linux", "server / CLI", 85},
}

// researchSpells は「じゅもん」。AI SDK が少ないときに埋める研究テーマ。
var researchSpells = []gear{
	{"Agent Design", "research core", 90},
	{"AI Literacy", "workshop magic", 88},
	{"Discussion Agents", "learning UX", 86},
}

// armorPriority は「よろい」に優先して載せる言語。
var armorPriority = []string{"TypeScript", "JavaScript", "PHP", "Python", "Vue", "Go", "Java", "Dockerfile", "Astro", "Swift", "Kotlin"}
