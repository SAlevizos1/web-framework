import { User, type UserProps } from './User';
import { Eventing } from './Eventing';

export class Collection<T, K> {
    models: T[] = [];
    events: Eventing = new Eventing();

    constructor(
        public rootUrl: string,
        public deserialize: (json: K) => T
    ) { }

    get on() {
        return this.events.on;
    }

    get trigger() {
        return this.events.trigger;
    }

    async fetch(): Promise<void> {
        const response = await globalThis.fetch(this.rootUrl);
        const data: K[] = await response.json();

        data.forEach((userData) => {
            this.models.push(this.deserialize(userData));
        });
        this.trigger('change');
    }
}