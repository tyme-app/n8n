import type {INodeProperties} from 'n8n-workflow';

export const fixedRateTaskOperations: INodeProperties[] = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {show: {resource: ['fixedRateTask']}},
        options: [
            {
                name: 'Create',
                value: 'create',
                description: 'Create a fixed rate task',
                action: 'Create a fixed rate task',
            },
            {
                name: 'Delete',
                value: 'delete',
                description: 'Delete a fixed rate task',
                action: 'Delete a fixed rate task',
            },
            {
                name: 'Search',
                value: 'search',
                description: 'Search fixed rate tasks',
                action: 'Search fixed rate tasks',
            },
            {
                name: 'Update',
                value: 'update',
                description: 'Update a fixed rate task',
                action: 'Update a fixed rate task',
            },
        ],
        default: 'search',
    },
];

export const fixedRateTaskFields: INodeProperties[] = [
    // ── Search ──────────────────────────────────────────────────────────────
    {
        displayName: 'Name',
        name: 'name',
        type: 'string',
        default: '',
        displayOptions: {show: {resource: ['fixedRateTask'], operation: ['search']}},
        description: 'Filter fixed rate tasks by name',
    },
    {
        displayName: 'Project ID',
        name: 'related_id',
        type: 'string',
        default: '',
        displayOptions: {show: {resource: ['fixedRateTask'], operation: ['search']}},
        description: 'Filter by parent project ID',
    },

    // ── Create ──────────────────────────────────────────────────────────────
    {
        displayName: 'Name',
        name: 'name',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {show: {resource: ['fixedRateTask'], operation: ['create']}},
        description: 'Name of the fixed rate task',
    },
    {
        displayName: 'Project ID',
        name: 'related_id',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {show: {resource: ['fixedRateTask'], operation: ['create']}},
        description: 'ID of the parent project',
    },
    {
        displayName: 'Additional Fields',
        name: 'additionalFields',
        type: 'collection',
        placeholder: 'Add Field',
        default: {},
        displayOptions: {show: {resource: ['fixedRateTask'], operation: ['create']}},
        options: [
            {
                displayName: 'Completed Date',
                name: 'completed_date',
                type: 'dateTime',
                default: '',
            },
            {
                displayName: 'ID',
                name: 'id',
                type: 'string',
                default: '',
                description: 'Custom ID for the fixed rate task. Auto-generated if omitted. Cannot be changed after creation.',
            },
            {
                displayName: 'Note',
                name: 'note',
                type: 'string',
                default: '',
                typeOptions: {rows: 3},
            },
        ],
    },

    // ── Update ──────────────────────────────────────────────────────────────
    {
        displayName: 'Fixed Rate Task ID',
        name: 'id',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {show: {resource: ['fixedRateTask'], operation: ['update']}},
        description: 'ID of the fixed rate task to update',
    },
    {
        displayName: 'Update Fields',
        name: 'updateFields',
        type: 'collection',
        placeholder: 'Add Field',
        default: {},
        displayOptions: {show: {resource: ['fixedRateTask'], operation: ['update']}},
        options: [
            {
                displayName: 'Completed Date',
                name: 'completed_date',
                type: 'dateTime',
                default: '',
            },
            {
                displayName: 'Name',
                name: 'name',
                type: 'string',
                default: '',
            },
            {
                displayName: 'Note',
                name: 'note',
                type: 'string',
                default: '',
                typeOptions: {rows: 3},
            },
            {
                displayName: 'Project ID',
                name: 'related_id',
                type: 'string',
                default: '',
            },
        ],
    },

    // ── Delete ──────────────────────────────────────────────────────────────
    {
        displayName: 'Fixed Rate Task ID',
        name: 'id',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {show: {resource: ['fixedRateTask'], operation: ['delete']}},
        description: 'ID of the fixed rate task to delete',
    },
];
