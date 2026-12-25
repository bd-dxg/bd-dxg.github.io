import { type MarkdownOptions } from 'vitepress'
import { groupIconMdPlugin } from 'vitepress-plugin-group-icons'

const markdown: MarkdownOptions = {
  lineNumbers: true,
  image: {
    lazyLoading: true,
  },
  config(md: any) {
    md.use(groupIconMdPlugin)
  },
}

export default markdown
