import type {INodeProperties} from 'n8n-workflow';

export const timedTaskOperations: INodeProperties[] = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {show: {resource: ['timedTask']}},
        options: [
            {
                name: 'Create',
                value: 'create',
                description: 'Create a timed task',
                action: 'Create a timed task',
            },
            {
                name: 'Delete',
                value: 'delete',
                description: 'Delete a timed task',
                action: 'Delete a timed task',
            },
            {
                name: 'Search',
                value: 'search',
                description: 'Search timed tasks',
                action: 'Search timed tasks',
            },
            {
                name: 'Update',
                value: 'update',
                description: 'Update a timed task',
                action: 'Update a timed task',
            },
        ],
        default: 'search',
    },
];

export const timedTaskFields: INodeProperties[] = [
    // ── Search ──────────────────────────────────────────────────────────────
    {
        displayName: 'Name',
        name: 'name',
        type: 'string',
        default: '',
        displayOptions: {show: {resource: ['timedTask'], operation: ['search']}},
        description: 'Filter timed tasks by name',
    },
    {
        displayName: 'Project ID',
        name: 'related_id',
        type: 'string',
        default: '',
        displayOptions: {show: {resource: ['timedTask'], operation: ['search']}},
        description: 'Filter by parent project ID',
    },

    // ── Create ──────────────────────────────────────────────────────────────
    {
        displayName: 'Name',
        name: 'name',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {show: {resource: ['timedTask'], operation: ['create']}},
        description: 'Name of the timed task',
    },
    {
        displayName: 'Project ID',
        name: 'related_id',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {show: {resource: ['timedTask'], operation: ['create']}},
        description: 'ID of the parent project',
    },
    {
        displayName: 'Additional Fields',
        name: 'additionalFields',
        type: 'collection',
        placeholder: 'Add Field',
        default: {},
        displayOptions: {show: {resource: ['timedTask'], operation: ['create']}},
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
                displayName: 'Hourly Rate',
                name: 'hourly_rate',
                type: 'number',
                default: 0,
            },
            {
                displayName: 'ID',
                name: 'id',
                type: 'string',
                default: '',
                description: 'Custom ID for the timed task. Auto-generated if omitted. Cannot be changed after creation.',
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
                displayName: 'Planned Duration (Seconds)',
                name: 'planned_duration',
                type: 'number',
                default: 0,
            },
            {
                displayName: 'Recurring Period',
                name: 'recurring_period',
                type: 'number',
                default: 0,
                description: 'Resets the totals periodically. Tasks should use the period of their project. See the API docs for the encoding (none=0, daily=100, weekly=200+weekday, monthly=300+day, yearly=400+month).',
            },
            {
                displayName: 'Rounding Method',
                name: 'rounding_method',
                type: 'options',
                options: [
                    {name: 'Down', value: 'DOWN'},
                    {name: 'Nearest', value: 'NEAREST'},
                    {name: 'Up', value: 'UP'},
                ],
                default: 'NEAREST',
            },
            {
                displayName: 'Rounding Minutes',
                name: 'rounding_minutes',
                type: 'number',
                default: 1,
                typeOptions: {minValue: 1},
            },
            {
                displayName: 'Start Date',
                name: 'start_date',
                type: 'dateTime',
                default: '',
            },
        ],
    },

    // ── Update ──────────────────────────────────────────────────────────────
    {
        displayName: 'Timed Task ID',
        name: 'id',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {show: {resource: ['timedTask'], operation: ['update']}},
        description: 'ID of the timed task to update',
    },
    {
        displayName: 'Update Fields',
        name: 'updateFields',
        type: 'collection',
        placeholder: 'Add Field',
        default: {},
        displayOptions: {show: {resource: ['timedTask'], operation: ['update']}},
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
                displayName: 'Hourly Rate',
                name: 'hourly_rate',
                type: 'number',
                default: 0,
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
                displayName: 'Planned Duration (Seconds)',
                name: 'planned_duration',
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
                description: 'Resets the totals periodically. Tasks should use the period of their project. See the API docs for the encoding (none=0, daily=100, weekly=200+weekday, monthly=300+day, yearly=400+month).',
            },
            {
                displayName: 'Rounding Method',
                name: 'rounding_method',
                type: 'options',
                options: [
                    {name: 'Down', value: 'DOWN'},
                    {name: 'Nearest', value: 'NEAREST'},
                    {name: 'Up', value: 'UP'},
                ],
                default: 'NEAREST',
            },
            {
                displayName: 'Rounding Minutes',
                name: 'rounding_minutes',
                type: 'number',
                default: 1,
                typeOptions: {minValue: 1},
            },
            {
                displayName: 'Start Date',
                name: 'start_date',
                type: 'dateTime',
                default: '',
            },
        ],
    },

    // ── Delete ──────────────────────────────────────────────────────────────
    {
        displayName: 'Timed Task ID',
        name: 'id',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {show: {resource: ['timedTask'], operation: ['delete']}},
        description: 'ID of the timed task to delete',
    },
];
