import { View } from './View';
import { User, type UserProps } from '../models/User';

export class UserForm extends View<User, UserProps> {


    eventsMap(): { [key: string]: () => void } {
        return {
            'click:.set-age': this.onSetAgeClick,
            'click:.change-name': this.onChangeNameClick
        };
    }

    onSetAgeClick = (): void => {
        this.model.setRandomAge();
    }

    onChangeNameClick = (): void => {
        const input = this.parent.querySelector('input');
        if (input) {
            const name = input.value;
            this.model.set({ name });
        }
    }

    template(): string {
        return `
            <div>
                <h1>User Form</h1>
                <div> User Name: ${this.model.get('name')}</div>
                <div> User Age: ${this.model.get('age')}</div>
                <input />
                <button class="change-name">Change Name</button>
                <button class="set-age">Set Random Age</button>
            </div>
        `;
    }



}