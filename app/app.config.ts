export default defineAppConfig({
  ui: {
    colors: {
      primary: "blue",
      neutral: "neutral",
    },

    container: {
      base: "w-full max-w-(--ui-container) mx-auto px-4 sm:px-6 lg:px-8",
    },
    card: {
      defaultVariants: {
        variant: "subtle",
      },
    },
    input: {
      defaultVariants: {
        size: "lg",
      },
    },
    textarea: {
      defaultVariants: {
        size: "lg",
      },
    },
    header: {
      slots: {
        root: "bg-transparent text-primary-900  dark:text-white",
      },
    },
    footer: {
      slots: {
        root: "bg-transparent text-primary-900  dark:text-white border-t border-default",
      },
    },

    prose: {
      codeGroup: {
        slots: {
          root: "relative group *:not-first:!my-0 *:not-first:!static my-5 ",
          list: "relative flex items-center gap-1 border border-muted bg-default border-0 rounded-t-md overflow-x-auto p-2",
        },
      },

      codePreview: {
        slots: {
          root: "my-5",
          preview: "flex justify-center  relative p-4 rounded-md ",
          code: "[&>div>pre]:rounded-t-none [&>div]:my-0",
        },
        variants: {
          code: {
            true: {
              preview:
                "rounded-b-none bg-elevated  border-0 dark:border-default",
            },
          },
        },
      },
      pre: {
        slots: {
          root: "relative my-5 group ",
          header:
            "flex items-center gap-1.5 border-0 relative  px-4 py-3 bg-accented/20 dark:bg-muted",
          filename: "text-default text-sm/6",
          icon: "size-4 shrink-0",
          copy: "absolute top-[11px] right-[11px] lg:opacity-0 lg:group-hover:opacity-100 transition",
          base: "group font-mono text-sm/6 border-0 rounded-md px-4 py-3 whitespace-pre-wrap break-words overflow-x-auto focus:outline-none",
        },
        variants: {
          filename: {
            true: {
              root: "[&>pre]:rounded-t-none [&>pre]:my-0 my-5  ",
            },
          },
        },
      },
      codeIcon: {
        "package.json": "i-vscode-icons-file-type-node",
        "tsconfig.json": "i-vscode-icons-file-type-tsconfig",
        ".npmrc": "i-vscode-icons-file-type-npm",
        ".editorconfig": "i-vscode-icons-file-type-editorconfig",
        ".eslintrc": "i-vscode-icons-file-type-eslint",
        ".eslintrc.cjs": "i-vscode-icons-file-type-eslint",
        ".eslintignore": "i-vscode-icons-file-type-eslint",
        "eslint.config.js": "i-vscode-icons-file-type-eslint",
        "eslint.config.mjs": "i-vscode-icons-file-type-eslint",
        "eslint.config.cjs": "i-vscode-icons-file-type-eslint",
        ".gitignore": "i-vscode-icons-file-type-git",
        "yarn.lock": "i-vscode-icons-file-type-yarn",
        ".env": "i-vscode-icons-file-type-dotenv",
        ".env.example": "i-vscode-icons-file-type-dotenv",
        ".vscode/settings.json": "i-vscode-icons-file-type-vscode",
        nuxt: "i-vscode-icons-file-type-nuxt",
        ".nuxtrc": "i-vscode-icons-file-type-nuxt",
        ".nuxtignore": "i-vscode-icons-file-type-nuxt",
        "nuxt.config.js": "i-vscode-icons-file-type-nuxt",
        "nuxt.config.ts": "i-vscode-icons-file-type-nuxt",
        "nuxt.schema.ts": "i-vscode-icons-file-type-nuxt",
        "tailwind.config.js": "i-vscode-icons-file-type-tailwind",
        "tailwind.config.ts": "i-vscode-icons-file-type-tailwind",
        vue: "i-vscode-icons-file-type-vue",
        ts: "i-vscode-icons-file-type-typescript",
        tsx: "i-vscode-icons-file-type-typescript",
        mjs: "i-vscode-icons-file-type-js",
        cjs: "i-vscode-icons-file-type-js",
        js: "i-vscode-icons-file-type-js",
        jsx: "i-vscode-icons-file-type-js",
        md: "i-vscode-icons-file-type-markdown",
        py: "i-vscode-icons-file-type-python",
        cs: "i-vscode-icons-file-type-csharp",
        asm: "i-vscode-icons-file-type-assembly",
        f: "i-vscode-icons-file-type-fortran",
        hs: "i-vscode-icons-file-type-haskell",
        fs: "i-vscode-icons-file-type-fsharp",
        kt: "i-vscode-icons-file-type-kotlin",
        rs: "i-vscode-icons-file-type-rust",
        rb: "i-vscode-icons-file-type-ruby",
        lsp: "i-vscode-icons-file-type-lisp",
        ps1: "i-vscode-icons-file-type-powershell",
        psd1: "i-vscode-icons-file-type-powershell",
        psm1: "i-vscode-icons-file-type-powershell",
        go: "i-vscode-icons-file-type-go",
        gleam: "i-vscode-icons-file-type-gleam",
        bicep: "i-vscode-icons-file-type-bicep",
        bicepparam: "i-vscode-icons-file-type-bicep",
        exs: "i-vscode-icons-file-type-elixir",
        erl: "i-vscode-icons-file-type-erlang",
        sbt: "i-vscode-icons-file-type-scala",
        h: "i-vscode-icons-file-type-cppheader",
        ino: "i-vscode-icons-file-type-arduino",
        pl: "i-vscode-icons-file-type-perl",
        jl: "i-vscode-icons-file-type-julia",
        dart: "i-vscode-icons-file-type-dartlang",
        ico: "i-vscode-icons-file-type-favicon",
        npm: "i-vscode-icons-file-type-npm",
        pnpm: "i-vscode-icons-file-type-pnpm",
        npx: "i-vscode-icons-file-type-npm",
        yarn: "i-vscode-icons-file-type-yarn",
        bun: "i-vscode-icons-file-type-bun",
        deno: "i-vscode-icons-file-type-deno",
        yml: "i-vscode-icons-file-type-yaml",
        terminal: "i-lucide-terminal",
      },
    },
    page: {
      slots: {
        root: "flex flex-col lg:grid lg:grid-cols-10 lg:gap-8",
        left: "lg:col-span-2",
        center: "lg:col-span-8",
        right: "lg:col-span-2 order-first lg:order-last",
      },
    },
    pageSection: {
      slots: {
        container:
          "flex flex-col lg:grid py-8 sm:py-8 lg:py-16 gap-8 sm:gap-16",
      },
    },
    pageAside: {
      slots: {
        root: "hidden overflow-hidden lg:block lg:max-h-[calc(100vh-var(--ui-header-height))] lg:sticky lg:top-(--ui-header-height) py-8 lg:ps-4 lg:-ms-4 lg:pe-6.5",
      },
    },
    pageBody: {
      base: "mt-8 pb-24 space-y-12 bg-elevated/30 px-5 pt-5",
    },
    pageHero: {
      slots: {
        root: "relative isolate",
        container:
          "flex flex-col lg:grid py-8 sm:py-8 lg:py-16 gap-16 sm:gap-y-24",
      },
    },

    dashboardToolbar: {
      slots: {
        root: " shrink-0 flex items-center justify-between border-b border-default px-4 sm:px-6 gap-1.5 overflow-x-auto min-h-[36px]",
      },
    },

    contentNavigation: {
      slots: {
        root: "",
        content: "overflow-hidden focus:outline-none ",
        list: "isolate -mx-0 -mt-0", // hilangkan margin negatif
        item: "",
        listWithChildren: "", // hilangkan indent
        itemWithChildren: "flex flex-col data-[state=open]:mb-1.5",
        trigger: "font-semibold",
        link: "group relative w-full py-1.5 flex items-center gap-1.5 text-sm focus:outline-none focus-visible:outline-none",
        linkLeadingIcon: "shrink-0 size-5",
        linkTrailing: "ms-auto inline-flex gap-1.5 items-center",
        linkTrailingBadge: "shrink-0",
        linkTrailingBadgeSize: "sm",
        linkTrailingIcon:
          "size-5 transform transition-transform duration-200 shrink-0 group-data-[state=open]:rotate-180",
        linkTitle: "truncate",
        linkTitleExternalIcon: "size-3 align-top text-dimmed",
      },
      variants: {
        level: {
          true: {
            item: "",
            itemWithChildren: "",
          },
        },
        active: {
          true: { link: "font-medium" },
          false: { link: "text-muted", linkLeadingIcon: "text-dimmed" },
        },
      },
      defaultVariants: {
        color: "primary",
        highlightColor: "primary",
        variant: "pill",
      },
    },
    navigationMenu: {
      
      variants: {
        orientation: {
          vertical: {
            root: "flex-col ",
            list: "space-y-2 ",
            childList: "space-y-1",
          },
        },
       
      },
    },
  },
  seo: {
    siteName: "blueink.id",
  },

  header: {
    title: "",
    to: "/",
    logo: {
      alt: "",
      light: "",
      dark: "",
    },
    search: true,
    colorMode: true,

    links: [
      {
        icon: "i-simple-icons-github",
        to: "https://github.com/nuxt-ui-templates/docs",
        target: "_blank",
        "aria-label": "GitHub",
      },
    ],
  },
  toc: {
    title: "Table of Contents",
    bottom: {
      title: "Community",

      links: [
        {
          icon: "simple-icons:python",
          label: "Python Official",
          to: "https://github.com/nuxt/ui",
          target: "_blank",
        },
        {
          icon: "simple-icons:go",
          label: "Go Official",
          to: "https://ui.nuxt.com/docs/getting-started/installation/nuxt",
          target: "_blank",
        },
        {
          icon: "simple-icons:typescript",
          label: "TypeScript",
          to: "https://ui.nuxt.com/docs/getting-started/installation/nuxt",
          target: "_blank",
        },
      ],
    },
  },
});
