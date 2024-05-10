import CoverImage from '@/components/ui/cover-image';
import { ASSETS_ARTICLES_COVIMG_PRELOC } from '@/lib/constants';
import { defineDocumentType, defineNestedType, makeSource } from 'contentlayer/source-files'

export const Article = defineDocumentType(() => ({
    name: 'Article',
    filePathPattern: `**/*.md`,
    fields: {
        id: { type: 'number', required: true },
        title: { type: 'string', required: true },
        author: { type: 'string' },
        coverImg: { type: 'string' },
        description: { type: 'markdown', default: '' },
        meta_description: { type: 'string', default: '' },
        topic_id: { type: 'number', required: true },
        created_date: { type: 'date', required: true },
        modified_date: { type: 'date' },
        slug: { type: 'string', required: true },
        attributes: { type: 'list', of: Attribute, default: [] },
        tags: { type: 'list', of: { type: 'string' }, default: [] }
    },
    computedFields: {
        coverImg: {type: 'string', resolve: i => i ? ASSETS_ARTICLES_COVIMG_PRELOC + i : null},
        url: { type: 'string', resolve: (article) => `/articles/${article._raw.flattenedPath}` },
    },
}));

export const Attribute = defineNestedType(() => ({
    name: 'Attribute',
    fields: {
        key: { type: 'string', required: true },
        value: { type: 'string', required: true }
    }
}));

export default makeSource({ contentDirPath: 'public/assets/articles/', documentTypes: [Article] });