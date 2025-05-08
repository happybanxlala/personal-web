import { defineDocumentType, defineNestedType, makeSource } from 'contentlayer2/source-files'

export const Attribute = defineNestedType(() => ({
    name: 'Attribute',
    fields: {
        key: { type: 'string', required: true },
        value: { type: 'string' },      // [data_value] is a number or string depending on .unit
        date: { type: 'date' },         // [data_value] is a date if not null 
        unit: { type: 'string' },       // [data_value] is a number if not null
        icon: { type: 'string' },       // icon src key
        remark: { type: 'string' },     // alt - description
    }
}));

export const Article = defineDocumentType(() => ({
    name: 'Article',
    filePathPattern: `**/*.md`,
    fields: {
        id: { type: 'number', required: true },
        title: { type: 'string', required: true },
        subtitle: { type: 'string' },
        author: { type: 'string' },
        category: { type: 'string' }, // TODO
        status: { type: 'string', default: 'published' },
        attributes: { type: 'list', of: Attribute, default: [] },
        og_image: { type: 'string' },
        description: { type: 'string', default: '-- To be written --' },
        meta_title: { type: 'string' },
        meta_description: { type: 'string', default: '' },
        tags: { type: 'list', of: { type: 'string' }, default: [] },
        created_date: { type: 'date', required: true },
        modified_date: { type: 'date' },
        order_index: { type: 'number' },
        series: { type: 'string' }, // TODO
        slug: { type: 'string', required: true },
        prequel: { type: 'string', description: 'slug of previous article'}, // TODO
        sequel: { type: 'string', description: 'slug of next article' }, // TODO
        is_featured: { type: 'boolean', default: false },
    },
    computedFields: {
        url: { type: 'string', resolve: (article) => `/articles/${article._raw.flattenedPath}` },
    },
}));

export default makeSource({
        contentDirPath: 'public/assets/articles/',
        documentTypes: [Article],
        fieldOptions:{bodyFieldName: 'content'},
        date: { timezone: '+08:00' }
    }
); 