<template>
    <div class="concert-passport" :style="passportStyle">
        <!-- Passport Header -->
        <div class="passport-header" :style="headerStyle">
            <div class="passport-icon">🎵</div>
            <div class="passport-title">{{ content.title || 'Concert Passport' }}</div>
            <div class="passport-subtitle">
                {{ stamps.length }} {{ stamps.length === 1 ? 'concert' : 'concerts' }} attended
            </div>
        </div>

        <!-- Stamps Grid -->
        <div class="stamps-grid" :style="gridStyle">
            <div
                v-for="(stamp, index) in stamps"
                :key="stamp.id || index"
                class="stamp"
                :class="{ 'stamp--used': true }"
                :style="stampItemStyle(stamp)"
                @click="onStampClick(stamp, index)"
            >
                <div class="stamp-border">
                    <div class="stamp-content">
                        <div class="stamp-artist">{{ stamp.artist || stamp.name }}</div>
                        <div class="stamp-divider"></div>
                        <div class="stamp-name">{{ stamp.name }}</div>
                        <div class="stamp-date">{{ formatDate(stamp.date) }}</div>
                        <div class="stamp-venue">{{ stamp.venue }}</div>
                    </div>
                </div>
            </div>

            <!-- Add Concert Button -->
            <div
                v-if="content.showAddButton !== false"
                class="stamp stamp--add"
                :style="addStampStyle"
                @click="onAddStamp"
            >
                <div class="stamp-border stamp-border--add">
                    <div class="stamp-add-icon">+</div>
                    <div class="stamp-add-label">{{ content.addButtonLabel || 'Add Concert' }}</div>
                </div>
            </div>
        </div>

        <!-- Empty State -->
        <div v-if="stamps.length === 0" class="empty-state">
            <div class="empty-icon">🎟️</div>
            <div class="empty-message">{{ content.emptyMessage || 'No concerts yet. Start your journey!' }}</div>
        </div>
    </div>
</template>

<script>
import { computed } from 'vue';

export default {
    props: {
        content: { type: Object, required: true },
        /* wwEditor:start */
        wwFrontState: { type: Object, required: true },
        wwEditorState: { type: Object, required: true },
        /* wwEditor:end */
        uid: { type: String, required: true },
        wwElementState: { type: Object, required: true },
    },
    emits: ['trigger-event', 'update:content:effect'],
    setup(props) {
        const { value: stamps, setValue: setStamps } = wwLib.wwVariable.useComponentVariable({
            uid: props.uid,
            name: 'stamps',
            type: 'array',
            defaultValue: computed(() => props.content.stamps || []),
        });

        return { stamps, setStamps };
    },
    computed: {
        /* wwEditor:start */
        isEditing() {
            return this.wwEditorState.editMode === wwLib.wwEditorHelper.EDIT_MODES.EDITION;
        },
        /* wwEditor:end */
        passportStyle() {
            return {
                backgroundColor: this.content.passportBgColor || '#1a1a2e',
                borderRadius: this.content.borderRadius || '16px',
                padding: this.content.padding || '20px',
                fontFamily: this.content.fontFamily || 'inherit',
                minHeight: this.content.minHeight || '200px',
            };
        },
        headerStyle() {
            return {
                color: this.content.headerColor || '#e2c27d',
            };
        },
        gridStyle() {
            return {
                gridTemplateColumns: `repeat(${this.content.columns || 2}, 1fr)`,
                gap: this.content.gap || '12px',
            };
        },
        addStampStyle() {
            return {
                '--stamp-color': this.content.addButtonColor || '#4a4a6a',
                '--stamp-text-color': this.content.addButtonTextColor || '#9090b0',
            };
        },
    },
    watch: {
        'content.stamps'(newStamps) {
            if (!newStamps) return;
            this.setStamps(newStamps);
        },
    },
    methods: {
        stampItemStyle(stamp) {
            return {
                '--stamp-color': stamp.color || this.content.stampColor || '#c0392b',
                '--stamp-text-color': this.content.stampTextColor || '#ffffff',
            };
        },
        formatDate(date) {
            if (!date) return '';
            try {
                return new Date(date).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                });
            } catch {
                return date;
            }
        },
        onStampClick(stamp, index) {
            this.$emit('trigger-event', { name: 'stampClick', event: { stamp, index } });
        },
        onAddStamp() {
            /* wwEditor:start */
            if (this.isEditing) return;
            /* wwEditor:end */
            this.$emit('trigger-event', { name: 'addStamp', event: {} });
        },
        // /!\ Use externally
        addConcertStamp(stamp) {
            const newStamp = {
                id: stamp.id || Date.now().toString(),
                name: stamp.name || 'Concert',
                artist: stamp.artist || '',
                date: stamp.date || new Date().toISOString().split('T')[0],
                venue: stamp.venue || '',
                color: stamp.color || this.content.stampColor || '#c0392b',
            };
            const updatedStamps = [...this.stamps, newStamp];
            this.setStamps(updatedStamps);
            this.$emit('trigger-event', { name: 'stampAdded', event: { stamp: newStamp, stamps: updatedStamps } });
        },
        removeConcertStamp(id) {
            const updatedStamps = this.stamps.filter(s => s.id !== id);
            this.setStamps(updatedStamps);
            this.$emit('trigger-event', { name: 'stampRemoved', event: { id, stamps: updatedStamps } });
        },
        clearStamps() {
            this.setStamps([]);
            this.$emit('trigger-event', { name: 'stampsCleared', event: { stamps: [] } });
        },
    },
};
</script>

<style lang="scss" scoped>
.concert-passport {
    display: flex;
    flex-direction: column;
    gap: 16px;
    box-sizing: border-box;
    width: 100%;
}

.passport-header {
    text-align: center;
    padding-bottom: 12px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);

    .passport-icon {
        font-size: 28px;
        margin-bottom: 4px;
    }

    .passport-title {
        font-size: 20px;
        font-weight: 700;
        letter-spacing: 2px;
        text-transform: uppercase;
    }

    .passport-subtitle {
        font-size: 12px;
        opacity: 0.6;
        margin-top: 4px;
        letter-spacing: 1px;
    }
}

.stamps-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
}

.stamp {
    cursor: pointer;
    transition: transform 0.15s ease;

    &:active {
        transform: scale(0.97);
    }
}

.stamp-border {
    border: 3px solid var(--stamp-color, #c0392b);
    border-radius: 8px;
    padding: 12px 10px;
    position: relative;
    background: transparent;

    /* Perforated edge effect */
    &::before,
    &::after {
        content: '';
        position: absolute;
        left: -8px;
        right: -8px;
        height: 0;
        border-top: 2px dashed var(--stamp-color, #c0392b);
        opacity: 0.4;
    }
    &::before {
        top: 6px;
    }
    &::after {
        bottom: 6px;
    }
}

.stamp-content {
    text-align: center;
    color: var(--stamp-text-color, #ffffff);

    .stamp-artist {
        font-size: 14px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 1px;
        color: var(--stamp-color, #c0392b);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .stamp-divider {
        width: 100%;
        height: 1px;
        background: var(--stamp-color, #c0392b);
        opacity: 0.5;
        margin: 6px 0;
    }

    .stamp-name {
        font-size: 11px;
        font-weight: 600;
        opacity: 0.9;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .stamp-date {
        font-size: 10px;
        opacity: 0.7;
        margin-top: 4px;
        font-style: italic;
    }

    .stamp-venue {
        font-size: 10px;
        opacity: 0.6;
        margin-top: 2px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
}

.stamp-border--add {
    border-style: dashed;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 90px;

    &::before,
    &::after {
        display: none;
    }
}

.stamp-add-icon {
    font-size: 24px;
    color: var(--stamp-text-color, #9090b0);
    line-height: 1;
}

.stamp-add-label {
    font-size: 11px;
    color: var(--stamp-text-color, #9090b0);
    margin-top: 6px;
    text-transform: uppercase;
    letter-spacing: 1px;
}

.empty-state {
    text-align: center;
    padding: 24px 0;
    color: rgba(255, 255, 255, 0.4);

    .empty-icon {
        font-size: 36px;
        margin-bottom: 8px;
    }

    .empty-message {
        font-size: 13px;
        font-style: italic;
    }
}
</style>
