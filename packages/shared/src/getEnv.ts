export default function GetEnv(env:string, throwError = true){
    if(throwError && !process.env[env]) throw new Error(`Environment variable ${env} is not defined`);

    return process.env[env];
}