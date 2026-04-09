import {Client, Account, ID } from 'appwrite';
import config from '../config/config.js';

export class AuthService{
    client = new Client();
    account;

    constructor(){
        this.client
            .setEndpoint(config.appwrite.url)
            .setProject(config.appwrite.projectId);
            this.account = new Account(this.client);
    }    


    async createAccount({email, password, name}){
        try {
           const UserAccount =  await this.account.create(ID.unique(), email, password, name)

           if(UserAccount){
            return this.login({email, password});
           }
            return UserAccount;
        } catch (error) {
            throw new Error(error.message || "Something went wrong");

        }
    }

    async login({email, password}){
        try {
           return await this. account.createEmailSession(email,password);
        } catch (error) {
            throw new Error(error.message || 'Login failed');
        }
    }

    async getCurrentUser(){
        try {
            return await this.account.get();
        } catch (error) {
            console.log("Appwrite User:: getCurrentUser :: error", error);
        }

        return null;
    }

    async logout(){
        try {
            await this.account.deleteSessions('current');
        } catch (error) {
            console.log("Appwrite User:: logOut :: error", error);
        }
    }

}

const authService = new AuthService();

export default authService;
