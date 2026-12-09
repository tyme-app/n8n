import type {INodeProperties} from 'n8n-workflow';

export const mileageRecordOperations: INodeProperties[] = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {show: {resource: ['mileageRecord']}},
        options: [
            {
                name: 'Create',
                value: 'create',
                description: 'Create a mileage record',
                action: 'Create a mileage record',
            },
            {
                name: 'Delete',
                value: 'delete',
                description: 'Delete a mileage record',
                action: 'Delete a mileage record',
            },
            {
                name: 'Update',
                value: 'update',
                description: 'Update a mileage record',
                action: 'Update a mileage record',
            },
        ],
        default: 'create',
    },
];

export const mileageRecordFields: INodeProperties[] = [
    // ── Create ──────────────────────────────────────────────────────────────
    {
        displayName: 'Mileage Task ID',
        name: 'related_id',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {show: {resource: ['mileageRecord'], operation: ['create']}},
        description: 'ID of the mileage task this record belongs to',
    },
    {
        displayName: 'Start Time',
        name: 'time_start',
        type: 'dateTime',
        required: true,
        default: '',
        displayOptions: {show: {resource: ['mileageRecord'], operation: ['create']}},
        description: 'Start time of the trip',
    },
    {
        displayName: 'Additional Fields',
        name: 'additionalFields',
        type: 'collection',
        placeholder: 'Add Field',
        default: {},
        displayOptions: {show: {resource: ['mileageRecord'], operation: ['create']}},
        options: [
            {
                displayName: 'Billing State',
                name: 'billing_state',
                type: 'options',
                options: [
                    {name: 'Unbilled', value: 0},
                    {name: 'Billed', value: 1},
                    {name: 'Paid', value: 2},
                ],
                default: 0,
            },
            {
                displayName: 'End Time',
                name: 'time_end',
                type: 'dateTime',
                default: '',
                description: 'End time of the trip',
            },
            {
                displayName: 'ID',
                name: 'id',
                type: 'string',
                default: '',
                description: 'Custom ID for the record. Auto-generated if omitted. Cannot be changed after creation.',
            },
            {
                displayName: 'Locked',
                name: 'locked',
                type: 'boolean',
                default: false,
                description: 'Whether the record is locked and can\'t be changed by regular users',
            },
            {
                displayName: 'Note',
                name: 'note',
                type: 'string',
                default: '',
                typeOptions: {rows: 3},
            },
            {
                displayName: 'Traveled Distance (Meters)',
                name: 'traveled_distance',
                type: 'number',
                default: 0,
                description: 'Traveled distance in meters',
            },
            {
                displayName: 'User ID',
                name: 'user_id',
                type: 'string',
                default: '',
                description: 'User ID the entry belongs to. If not provided on create: yours.',
            },
        ],
    },

    // ── Update ──────────────────────────────────────────────────────────────
    {
        displayName: 'Mileage Record ID',
        name: 'id',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {show: {resource: ['mileageRecord'], operation: ['update']}},
        description: 'ID of the mileage record to update',
    },
    {
        displayName: 'Mileage Task ID',
        name: 'related_id',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {show: {resource: ['mileageRecord'], operation: ['update']}},
        description: 'ID of the mileage task this record belongs to',
    },
    {
        displayName: 'Start Time',
        name: 'time_start',
        type: 'dateTime',
        required: true,
        default: '',
        displayOptions: {show: {resource: ['mileageRecord'], operation: ['update']}},
        description: 'Start time of the trip',
    },
    {
        displayName: 'Update Fields',
        name: 'updateFields',
        type: 'collection',
        placeholder: 'Add Field',
        default: {},
        displayOptions: {show: {resource: ['mileageRecord'], operation: ['update']}},
        options: [
            {
                displayName: 'Billing State',
                name: 'billing_state',
                type: 'options',
                options: [
                    {name: 'Unbilled', value: 0},
                    {name: 'Billed', value: 1},
                    {name: 'Paid', value: 2},
                ],
                default: 0,
            },
            {
                displayName: 'End Time',
                name: 'time_end',
                type: 'dateTime',
                default: '',
                description: 'End time of the trip',
            },
            {
                displayName: 'Locked',
                name: 'locked',
                type: 'boolean',
                default: false,
                description: 'Whether the record is locked and can\'t be changed by regular users',
            },
            {
                displayName: 'Note',
                name: 'note',
                type: 'string',
                default: '',
                typeOptions: {rows: 3},
            },
            {
                displayName: 'Traveled Distance (Meters)',
                name: 'traveled_distance',
                type: 'number',
                default: 0,
                description: 'Traveled distance in meters',
            },
            {
                displayName: 'User ID',
                name: 'user_id',
                type: 'string',
                default: '',
            },
        ],
    },

    // ── Delete ──────────────────────────────────────────────────────────────
    {
        displayName: 'Mileage Record ID',
        name: 'id',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {show: {resource: ['mileageRecord'], operation: ['delete']}},
        description: 'ID of the mileage record to delete',
    },
];
