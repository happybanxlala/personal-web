import { defineDocumentType, makeSource } from 'contentlayer/source-files'

export const Article = defineDocumentType(() => ({
    name: 'Article',
    filePathPattern: `**/*.md`,
    fields: {
        id: { type: 'number', required: true },
        title: { type: 'string', required: true },
        author: { type: 'string' },
        coverImg: { type: 'string' },
        description: { type: 'string', default: '' },
        meta_description: { type: 'string', default: '' },
        topic_id: { type: 'number', required: true },
        created_date: { type: 'string', required: true },
        modified_date: { type: 'string' },
        slug: { type: 'string', required: true },
        attributes: { type: 'list', of: { type: 'json' }, default: [] },
        tags: { type: 'list', of: { type: 'string' }, default: [] }
    },
    computedFields: {
        url: { type: 'string', resolve: (article) => `/articles/${article._raw.flattenedPath}` },
    },
}))

export default makeSource({ contentDirPath: 'public/assets/articles/', documentTypes: [Article] })