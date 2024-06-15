import { defineDocumentType, defineNestedType, makeSource } from 'contentlayer/source-files'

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
        subtitle: { type: 'string'},
        author: { type: 'string' },
        attributes: { type: 'list', of: Attribute, default: [] },
        coverImg: { type: 'string' },
        description: { type: 'string', default: '-- To be written --' },
        meta_description: { type: 'string', default: '' },
        tags: { type: 'list', of: { type: 'string' }, default: [] },
        created_date: { type: 'date', required: true },
        modified_date: { type: 'date' },
        order_index: { type: 'number'},
        prequel: { type: 'string'},
        slug: { type: 'string', required: true },
    },
    computedFields: {
        coverImg: { type: 'string', resolve: i => i.coverImg ? '/assets/image/' + i.coverImg : null },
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