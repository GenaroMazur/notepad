import Server from "./Server";

export default class Core {
    public serverExpress?: Server;

    private constructor() {
    }

    private static _instance: Core;
    public static get instance() {
        if (!this._instance) {
            this._instance = new Core();
        }

        return this._instance;
    }

    public async start() {
        await Promise.all([]);

        await this.serverExpress?.start();
    }

    public async stop() {
        await this.serverExpress?.stop();

        await Promise.all([]);
    }
}
