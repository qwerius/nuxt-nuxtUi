navigationMenu: {
      variants: {
        orientation: {
          vertical: {
            root: 'flex-col',
            link: 'flex-row px-2.5 py-1.5 before:inset-y-px before:inset-x-0',
            childLabel: 'px-1.5 py-0.5',
            childLink: 'p-1.5 gap-1.5 before:inset-y-px before:inset-x-0',
          },
        },
        color: {
          primary: {
            link: 'focus-visible:before:ring-primary text-primary', // Primary color link
            childLink: 'focus-visible:before:ring-primary text-primary',
          },
        },
        active: {
          true: {
            link: 'text-primary py-2', // Padding-top pada elemen yang aktif
            childLink: 'text-primary py-2', // Padding pada child jika diperlukan
          },
          false: {
            link: 'text-muted', // Non-active state akan menggunakan warna `text-muted`
            childLink: 'text-muted',
          },
        },
      },
      defaultVariants: {
        color: 'primary', // Default color diatur ke primary
      },
      
    },