import conf from '../conf/conf.js'
import { Client,ID,Databases,Query,Storage } from "appwrite";
export class Service {
    client = new Client();
    databases;
    bucket;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);

        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
    }

    async createPost({ title, slug, content, featuredImage, status, userId }) {
        try {
            return await this.databases.createDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    userId
                }
            );
        } catch (error) {
            throw error;
        }
    }

    async updatePost(slug, { title, content, featuredImage, status }) {
        try {
            return await this.databases.updateDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status
                }
            );
        } catch (error) {
            console.log("Appwrite service :: updatePost :: error", error);
        }
    }
    async deletePost(slug){
        try {
            await this.databases.deleteDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            )
            return true;
        } catch (error) {
            console.log("Appwrite service :: updatePost :: error", error);
            return false;
        }
    }
    async getPost(slug){
        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            )
        } catch (error) {
            console.log("Appwrite service :: updatePost :: error", error);
            return false;
        }
    }
    
    async getPosts(queries = [Query.equal("status","active")]){
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                queries,
            )
        } catch (error) {
            console.log("Appwrite service :: updatePost :: error", error);
            return false;
        }
    }

    //file upload services

    async uploadeFile(file){
        try {
            return await this.bucket.createFile(
                conf.appwriteBucketId,
                ID.unique(),
                file
            )
        } catch (error) {
            console.log("Appwrite service :: updatePost :: error", error);
            return false;
        }
    }

    async deleteFile(fileId){
        try {
            await this.bucket.deleteFile(
                conf.appwriteBucketId,
                fileId
            )
        } catch (error) {
            console.log("Appwrite service :: updatePost :: error", error);
            return false;
        }
    }

    //no need to write async cause its quite fast and dosent return any promise

    getFilePreview(fileId){
        return this.bucket.getFilePreview(
            conf.appwriteBucketId,
            fileId
        )
    }

}

const service = new Service();
export default service;




/*

🔷 Big Picture First (VERY IMPORTANT)

This file is your backend abstraction layer.

React components NEVER talk to Appwrite directly.
They talk to this Service class.
This class talks to Appwrite.

So the flow is:

React UI
   ↓
Service (this file)
   ↓
Appwrite SDK
   ↓
Appwrite Cloud (DB + Storage)


This is clean architecture. Good practice.

🔷 What this file actually represents

This file handles 3 big responsibilities:

1️⃣ Post CRUD (Create, Read, Update, Delete)
2️⃣ File Storage (upload, delete, preview)
3️⃣ Configuration + connection to Appwrite

Everything is centralized in one service.

🔷 Imports (What tools you’re using)
import conf from '../conf.js'


➡️ Your Appwrite IDs & URLs

Database ID

Collection ID

Bucket ID

Project ID

Endpoint

Keeps secrets/config out of code 👍

import { Client, ID, Databases, Query, Storage } from "appwrite";


These are Appwrite SDK modules:

Module	Purpose
Client	Connects your app to Appwrite
Databases	CRUD on database documents
Storage	File upload/delete/preview
ID	Generate unique IDs
Query	Filter database results
🔷 Class-level structure
export class Service {
    client = new Client();
    databases;
    bucket;


This means:

One Appwrite client

One database connection

One storage connection

Reusable everywhere.

🔷 Constructor (Connection setup)
constructor() {
    this.client
        .setEndpoint(conf.appwriteUrl)
        .setProject(conf.appwriteProjectId);

    this.databases = new Databases(this.client);
    this.bucket = new Storage(this.client);
}

What happens here:

You tell Appwrite:

Which project

Which endpoint

You create:

databases → DB operations

bucket → File operations

⚠️ This runs once when service is created.

🔷 POST FLOW (Core of your app)
1️⃣ Create Post
createPost({ title, slug, content, featuredImage, status, userId })

What happens:

slug = document ID

Stores a post in Appwrite DB

Data saved:

title

content

featuredImage (file ID)

status

userId

Why slug?

Same slug used in:

URL

Fetch

Update

Delete

Single source of truth.

2️⃣ Update Post
updatePost(slug, updatedData)

Meaning:

Appwrite looks up:

Database → Collection → Document(slug)


Updates only passed fields

⚠️ Slug NEVER changes
This keeps URLs stable.

3️⃣ Delete Post
deletePost(slug)

What happens:

Deletes the document by ID

Returns true / false

Used when:

User deletes a blog

Admin removes content

4️⃣ Get Single Post
getPost(slug)

Used when:

Opening /post/:slug

Viewing details page

Slug → document ID → instant fetch.

5️⃣ Get Multiple Posts (List)
getPosts([Query.equal("status","active")])

Important concept here:

Query filters DB data

Default → only active posts

You can later add:

Query.orderDesc("$createdAt")
Query.limit(10)
Query.equal("userId", id)


Very scalable.

🔷 FILE FLOW (Storage system)
6️⃣ Upload File
uploadeFile(file)

What happens:

Uploads file to Appwrite Storage

Generates unique file ID

Returns file metadata

That returned ID becomes:

featuredImage


Linked to post.

7️⃣ Delete File
deleteFile(fileId)


Used when:

Post is deleted

Image is replaced

Keeps storage clean.

8️⃣ File Preview (Fast)
getFilePreview(fileId)

Why not async?

Appwrite returns a URL

No promise needed

Used directly in <img src=...>

🔷 How EVERYTHING connects (FULL FLOW)
CREATE POST
User selects image
→ uploadFile() → fileId
→ generate slug
→ createPost({ slug, featuredImage: fileId })

VIEW POST
/post/:slug
→ getPost(slug)
→ getFilePreview(featuredImage)

UPDATE POST
updatePost(slug, updatedData)
(optional new image → uploadFile)

DELETE POST
deletePost(slug)
→ deleteFile(featuredImage)

🔷 Why this design is GOOD

✅ Separation of concerns
✅ Easy to debug
✅ Easy to change backend later
✅ Clean React components
✅ Interview-ready architecture

🔷 Important notes (VERY IMPORTANT)
1️⃣ Slug must be unique

You enforce this manually

Appwrite won’t allow duplicates

2️⃣ Slug should NOT change

URLs break

SEO breaks

Links break

3️⃣ Always delete files when deleting posts

Or storage fills up forever.

4️⃣ Errors should be re-thrown in production

You may later replace console.log with toast or logger.

🔷 Final mental model (remember this)

This file is a bridge between React and Appwrite.
React never talks to Appwrite directly.
All data, files, and queries go through this Service.

*/