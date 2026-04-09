import config from './config.js';
import {Client, ID, Databases, Storage, Query} from 'appwrite';


export class Service{
    client = new Client();
    databases;
    storage;

    constructor(){
        this.client
            .setEndpoint(config.appwrite.url)
            .setProject(config.appwrite.projectId);
            this.databases = new Databases(this.client);
            this.storage = new Storage(this.client);
    }

    async createPost({title, slug, content, featuredImage, status, userId}){
        try {
            return await this.databases.createDocument(
                config.databaseId,
                config.collectionId,
                slug,
                {
                    title, 
                    content,
                    featuredImage,
                    status,
                    userId,
                }
            )
        } catch (error) {
            console.log("Appwrite Service:: createPost :: error", error);
        }
    }

    async updatePost(slug, {title, content, featuredImage, status, userId}){
        try {
            return await this.databases.updateDocument(
                config.databaseId,
                config.collectionId,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    userId,
                }
            )
        } catch (error) {
            console.log("Appwrite Service:: updatePost :: error", error);
        }
    }

    async deletePost(slug){
        try {
            await this.databases.deleteDocument(
                config.databaseId,
                config.collectionId,
                slug,
            )
             return true;

        } catch (error) {
            console.log("Appwrite Service:: deletePost :: error", error);
            return false;
        }
    }

    async getPost(slug){
        try {
            return await this.databases.getDocument(
                config.databaseId,
                config.collectionId,
                slug,
            )
        } catch (error) {
            console.log("Appwrite Service:: getPost :: error", error);
        }
    }

    async getPosts(queries = [Query.equal("status", "active")]){
        try {
            return await this.databases.listDocuments(
                config.databaseId,
                config.collectionId,
                queries,
            )
        } catch (error) {
            console.log("Appwrite Service:: getPosts :: error", error);
            return false;
        }
    }

    async uploadFile(file){
        try {
            return await this.storage.createFile(
                config.bucketId,
                ID.unique(),
                file,
            )
        } catch (error) {
            console.log("Appwrite Service:: uploadFile :: error", error);
        }
    }

    async deleteFile(fileId){
        try {
            await this.storage.deleteFile(
                config.bucketId,
                fileId,
            )
            return true;
        } catch (error) {
            console.log("Appwrite Service:: deleteFile :: error", error);
            return false;
        }
    }

    async getFilePreview(fileId){
        try {
            return await this.storage.getFilePreview(
                config.bucketId,
                fileId,
            )
        } catch (error) {
            console.log("Appwrite Service:: getFilePreview :: error", error);
        }
    }
}


const service = new Service();
export default service;