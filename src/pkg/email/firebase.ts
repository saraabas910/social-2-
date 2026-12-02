import { App, initializeApp, cert } from 'firebase-admin/app';
import { getMessaging } from 'firebase-admin/messaging';

export class FirebaseProvider {
    private readonly client: App;

    constructor(config: any) {
        this.client = initializeApp({
            credential: cert(config)
        });
    }

    async send(to: string, title: string, body: string): Promise<void> {
        const message = {
            token: to,
            notification: {
                title,
                body
            }
        };

        await getMessaging(this.client).send(message);
    }
}