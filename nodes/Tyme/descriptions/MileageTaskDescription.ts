import type {INodeProperties} from 'n8n-workflow';

export const mileageTaskOperations: INodeProperties[] = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {show: {resource: ['mileageTask']}},
        options: [
            {
                name: 'Create',
                value: 'create',
                description: 'Create a mileage task',
                action: 'Create a mileage task',
            },
            {
                name: 'Delete',
                value: 'delete',
                description: 'Delete a mileage task',
                action: 'Delete a mileage task',
            },
            {
                name: 'Search',
                value: 'search',
                description: 'Search mileage tasks',
                action: 'Search mileage tasks',
            },
            {
                name: 'Update',
                value: 'update',
                description: 'Update a mileage task',
                action: 'Update a mileage task',
            },
        ],
        default: 'search',
    },
];

export const mileageTaskFields: INodeProperties[] = [
    // ── Search ──────────────────────────────────────────────────────────────
    {
        displayName: 'Name',
        name: 'name',
        type: 'string',
        default: '',
        displayOptions: {show: {resource: ['mileageTask'], operation: ['search']}},
        description: 'Filter mileage tasks by name',
    },
    {
        displayName: 'Project ID',
        name: 'related_id',
        type: 'string',
        default: '',
        displayOptions: {show: {resource: ['mileageTask'], operation: ['search']}},
        description: 'Filter by parent project ID',
    },

    // ── Create ──────────────────────────────────────────────────────────────
    {
        displayName: 'Name',
        name: 'name',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {show: {resource: ['mileageTask'], operation: ['create']}},
        description: 'Name of the mileage task',
    },
    {
        displayName: 'Project ID',
        name: 'related_id',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {show: {resource: ['mileageTask'], operation: ['create']}},
        description: 'ID of the parent project',
    },
    {
        displayName: 'Additional Fields',
        name: 'additionalFields',
        type: 'collection',
        placeholder: 'Add Field',
        default: {},
        displayOptions: {show: {resource: ['mileageTask'], operation: ['create']}},
        options: [
            {
                displayName: 'Billable',
                name: 'billable',
                type: 'boolean',
                default: true,
            },
            {
                displayName: 'Completed Date',
                name: 'completed_date',
                type: 'dateTime',
                default: '',
            },
            {
                displayName: 'Due Date',
                name: 'due_date',
                type: 'dateTime',
                default: '',
            },
            {
                displayName: 'ID',
                name: 'id',
                type: 'string',
                default: '',
                description: 'Custom ID for the mileage task. Auto-generated if omitted. Cannot be changed after creation.',
            },
            {
                displayName: 'Kilometer Rate',
                name: 'kilometer_rate',
                type: 'number',
                default: 0,
                description: 'Rate per kilometer. Convert if you are using miles.',
            },
            {
                displayName: 'Note',
                name: 'note',
                type: 'string',
                default: '',
                typeOptions: {rows: 3},
            },
            {
                displayName: 'Planned Budget',
                name: 'planned_budget',
                type: 'number',
                default: 0,
            },
            {
                displayName: 'Recurring Period',
                name: 'recurring_period',
                type: 'number',
                default: 0,
                description: 'Resets the totals periodically. See the API docs for the encoding (none=0, daily=100, weekly=200+weekday, monthly=300+day, yearly=400+month).',
            },
        ],
    },

    // ── Update ──────────────────────────────────────────────────────────────
    {
        displayName: 'Mileage Task ID',
        name: 'id',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {show: {resource: ['mileageTask'], operation: ['update']}},
        description: 'ID of the mileage task to update',
    },
    {
        displayName: 'Update Fields',
        name: 'updateFields',
        type: 'collection',
        placeholder: 'Add Field',
        default: {},
        displayOptions: {show: {resource: ['mileageTask'], operation: ['update']}},
        options: [
            {
                displayName: 'Billable',
                name: 'billable',
                type: 'boolean',
                default: true,
            },
            {
                displayName: 'Completed Date',
                name: 'completed_date',
                type: 'dateTime',
                default: '',
            },
            {
                displayName: 'Due Date',
                name: 'due_date',
                type: 'dateTime',
                default: '',
            },
            {
                displayName: 'Kilometer Rate',
                name: 'kilometer_rate',
                type: 'number',
                default: 0,
                description: 'Rate per kilometer. Convert if you are using miles.',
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
                displayName: 'Planned Budget',
                name: 'planned_budget',
                type: 'number',
                default: 0,
            },
            {
                displayName: 'Project ID',
                name: 'related_id',
                type: 'string',
                default: '',
            },
            {
                displayName: 'Recurring Period',
                name: 'recurring_period',
                type: 'number',
                default: 0,
                description: 'Resets the totals periodically. See the API docs for the encoding (none=0, daily=100, weekly=200+weekday, monthly=300+day, yearly=400+month).',
            },
        ],
    },

    // ── Delete ──────────────────────────────────────────────────────────────
    {
        displayName: 'Mileage Task ID',
        name: 'id',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {show: {resource: ['mileageTask'], operation: ['delete']}},
        description: 'ID of the mileage task to delete',
    },
];
