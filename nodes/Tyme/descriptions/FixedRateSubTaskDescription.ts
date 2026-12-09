import type {INodeProperties} from 'n8n-workflow';

export const fixedRateSubTaskOperations: INodeProperties[] = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {show: {resource: ['fixedRateSubTask']}},
        options: [
            {
                name: 'Create',
                value: 'create',
                description: 'Create a fixed rate sub-task',
                action: 'Create a fixed rate sub task',
            },
            {
                name: 'Delete',
                value: 'delete',
                description: 'Delete a fixed rate sub-task',
                action: 'Delete a fixed rate sub task',
            },
            {
                name: 'Search',
                value: 'search',
                description: 'Search fixed rate sub-tasks',
                action: 'Search fixed rate sub tasks',
            },
            {
                name: 'Update',
                value: 'update',
                description: 'Update a fixed rate sub-task',
                action: 'Update a fixed rate sub task',
            },
        ],
        default: 'search',
    },
];

export const fixedRateSubTaskFields: INodeProperties[] = [
    // ── Search ──────────────────────────────────────────────────────────────
    {
        displayName: 'Name',
        name: 'name',
        type: 'string',
        default: '',
        displayOptions: {show: {resource: ['fixedRateSubTask'], operation: ['search']}},
        description: 'Filter fixed rate sub-tasks by name',
    },
    {
        displayName: 'Fixed Rate Task ID',
        name: 'related_id',
        type: 'string',
        default: '',
        displayOptions: {show: {resource: ['fixedRateSubTask'], operation: ['search']}},
        description: 'Filter by parent fixed rate task ID',
    },

    // ── Create ──────────────────────────────────────────────────────────────
    {
        displayName: 'Name',
        name: 'name',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {show: {resource: ['fixedRateSubTask'], operation: ['create']}},
        description: 'Name of the fixed rate sub-task',
    },
    {
        displayName: 'Fixed Rate Task ID',
        name: 'related_id',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {show: {resource: ['fixedRateSubTask'], operation: ['create']}},
        description: 'ID of the parent fixed rate task',
    },
    {
        displayName: 'Additional Fields',
        name: 'additionalFields',
        type: 'collection',
        placeholder: 'Add Field',
        default: {},
        displayOptions: {show: {resource: ['fixedRateSubTask'], operation: ['create']}},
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
                description: 'Date of the sub-task, e.g. the purchase date. Keep in sync with the time_start/time_end of its Fixed Rate Record.',
            },
            {
                displayName: 'Fixed Rate',
                name: 'fixed_rate',
                type: 'number',
                default: 0,
                description: 'Price per unit',
            },
            {
                displayName: 'ID',
                name: 'id',
                type: 'string',
                default: '',
                description: 'Custom ID for the sub-task. Auto-generated if omitted. Cannot be changed after creation.',
            },
            {
                displayName: 'Note',
                name: 'note',
                type: 'string',
                default: '',
                typeOptions: {rows: 3},
                description: 'Keep in sync with the note of its Fixed Rate Record',
            },
            {
                displayName: 'Quantity',
                name: 'quantity',
                type: 'number',
                default: 0,
                description: 'Number of units',
            },
        ],
    },

    // ── Update ──────────────────────────────────────────────────────────────
    {
        displayName: 'Fixed Rate Sub-Task ID',
        name: 'id',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {show: {resource: ['fixedRateSubTask'], operation: ['update']}},
        description: 'ID of the fixed rate sub-task to update',
    },
    {
        displayName: 'Update Fields',
        name: 'updateFields',
        type: 'collection',
        placeholder: 'Add Field',
        default: {},
        displayOptions: {show: {resource: ['fixedRateSubTask'], operation: ['update']}},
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
                description: 'Date of the sub-task, e.g. the purchase date. Keep in sync with the time_start/time_end of its Fixed Rate Record.',
            },
            {
                displayName: 'Fixed Rate',
                name: 'fixed_rate',
                type: 'number',
                default: 0,
                description: 'Price per unit',
            },
            {
                displayName: 'Fixed Rate Task ID',
                name: 'related_id',
                type: 'string',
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
                description: 'Keep in sync with the note of its Fixed Rate Record',
            },
            {
                displayName: 'Quantity',
                name: 'quantity',
                type: 'number',
                default: 0,
                description: 'Number of units',
            },
        ],
    },

    // ── Delete ──────────────────────────────────────────────────────────────
    {
        displayName: 'Fixed Rate Sub-Task ID',
        name: 'id',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {show: {resource: ['fixedRateSubTask'], operation: ['delete']}},
        description: 'ID of the fixed rate sub-task to delete',
    },
];
