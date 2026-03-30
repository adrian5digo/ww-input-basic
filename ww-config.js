export default {
    editor: {
        label: { en: 'Concert Passport', fr: 'Passeport Concert' },
        icon: 'ticket',
        customSettingsPropertiesOrder: [
            'stamps',
            'title',
            'emptyMessage',
            ['showAddButton', 'addButtonLabel'],
            'columns',
            'gap',
        ],
        customStylePropertiesOrder: [
            ['passportBgColor', 'headerColor'],
            ['stampColor', 'stampTextColor'],
            ['addButtonColor', 'addButtonTextColor'],
            ['borderRadius', 'padding', 'minHeight'],
        ],
    },
    actions: [
        {
            label: { en: 'Add concert stamp', fr: 'Ajouter un tampon de concert' },
            action: 'addConcertStamp',
            args: [
                {
                    name: 'stamp',
                    type: 'object',
                    label: { en: 'Concert data' },
                },
            ],
        },
        {
            label: { en: 'Remove concert stamp', fr: 'Supprimer un tampon de concert' },
            action: 'removeConcertStamp',
            args: [
                {
                    name: 'id',
                    type: 'string',
                    label: { en: 'Stamp ID' },
                },
            ],
        },
        {
            label: { en: 'Clear all stamps', fr: 'Effacer tous les tampons' },
            action: 'clearStamps',
        },
    ],
    triggerEvents: [
        {
            name: 'addStamp',
            label: { en: 'On add stamp button click' },
            event: {},
            default: true,
        },
        {
            name: 'stampClick',
            label: { en: 'On stamp click' },
            event: { stamp: {}, index: 0 },
        },
        {
            name: 'stampAdded',
            label: { en: 'On stamp added' },
            event: { stamp: {}, stamps: [] },
        },
        {
            name: 'stampRemoved',
            label: { en: 'On stamp removed' },
            event: { id: '', stamps: [] },
        },
        {
            name: 'stampsCleared',
            label: { en: 'On stamps cleared' },
            event: { stamps: [] },
        },
    ],
    properties: {
        stamps: {
            label: { en: 'Stamps (concerts)', fr: 'Tampons (concerts)' },
            type: 'Array',
            section: 'settings',
            bindable: true,
            defaultValue: [],
            /* wwEditor:start */
            bindingValidation: {
                type: 'array',
                tooltip:
                    'An array of concert objects: `[{ id, name, artist, date, venue, color }]`',
            },
            /* wwEditor:end */
        },
        title: {
            label: { en: 'Passport title', fr: 'Titre du passeport' },
            type: 'Text',
            section: 'settings',
            bindable: true,
            defaultValue: 'Concert Passport',
            /* wwEditor:start */
            bindingValidation: {
                type: 'string',
                tooltip: 'A string for the passport title: `"My Concert Passport"`',
            },
            /* wwEditor:end */
        },
        emptyMessage: {
            label: { en: 'Empty state message', fr: 'Message état vide' },
            type: 'Text',
            section: 'settings',
            bindable: true,
            defaultValue: 'No concerts yet. Start your journey!',
        },
        showAddButton: {
            label: { en: 'Show add button', fr: 'Afficher bouton ajout' },
            type: 'OnOff',
            section: 'settings',
            defaultValue: true,
            bindable: true,
        },
        addButtonLabel: {
            label: { en: 'Add button label', fr: 'Libellé bouton ajout' },
            type: 'Text',
            section: 'settings',
            bindable: true,
            defaultValue: 'Add Concert',
            hidden: content => !content.showAddButton,
        },
        columns: {
            label: { en: 'Columns', fr: 'Colonnes' },
            type: 'Number',
            options: { min: 1, max: 4, step: 1 },
            section: 'settings',
            defaultValue: 2,
            bindable: true,
        },
        gap: {
            label: { en: 'Stamps gap', fr: 'Espacement tampons' },
            type: 'Length',
            options: {
                unitChoices: [{ value: 'px', label: 'px', min: 0, max: 40 }],
            },
            defaultValue: '12px',
            responsive: true,
        },
        passportBgColor: {
            label: { en: 'Background color', fr: 'Couleur de fond' },
            type: 'Color',
            options: { nullable: true },
            bindable: true,
            responsive: true,
            states: true,
            defaultValue: '#1a1a2e',
        },
        headerColor: {
            label: { en: 'Header color', fr: 'Couleur entête' },
            type: 'Color',
            options: { nullable: true },
            bindable: true,
            responsive: true,
            defaultValue: '#e2c27d',
        },
        stampColor: {
            label: { en: 'Stamp color', fr: 'Couleur tampon' },
            type: 'Color',
            options: { nullable: true },
            bindable: true,
            responsive: true,
            states: true,
            defaultValue: '#c0392b',
        },
        stampTextColor: {
            label: { en: 'Stamp text color', fr: 'Couleur texte tampon' },
            type: 'Color',
            options: { nullable: true },
            bindable: true,
            responsive: true,
            defaultValue: '#ffffff',
        },
        addButtonColor: {
            label: { en: 'Add button color', fr: "Couleur bouton d'ajout" },
            type: 'Color',
            options: { nullable: true },
            bindable: true,
            responsive: true,
            defaultValue: '#4a4a6a',
        },
        addButtonTextColor: {
            label: { en: 'Add button text color', fr: "Couleur texte bouton d'ajout" },
            type: 'Color',
            options: { nullable: true },
            bindable: true,
            responsive: true,
            defaultValue: '#9090b0',
        },
        borderRadius: {
            label: { en: 'Border radius', fr: 'Rayon de bordure' },
            type: 'Length',
            options: {
                unitChoices: [{ value: 'px', label: 'px', min: 0, max: 40 }],
            },
            defaultValue: '16px',
            responsive: true,
        },
        padding: {
            label: { en: 'Padding', fr: 'Rembourrage' },
            type: 'Length',
            options: {
                unitChoices: [{ value: 'px', label: 'px', min: 0, max: 60 }],
            },
            defaultValue: '20px',
            responsive: true,
        },
        minHeight: {
            label: { en: 'Min height', fr: 'Hauteur minimale' },
            type: 'Length',
            options: {
                unitChoices: [{ value: 'px', label: 'px', min: 0, max: 800 }],
            },
            defaultValue: '200px',
            responsive: true,
        },
    },
};
