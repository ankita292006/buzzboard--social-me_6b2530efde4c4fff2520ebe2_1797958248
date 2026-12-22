
import { LightningElement, wire } from 'lwc';
import getTodaysScheduledPosts from '@salesforce/apex/TodaysScheduledPostsController.getTodaysScheduledPosts';

export default class TodaysScheduledPosts extends LightningElement {

    posts = [];
    error;

    @wire(getTodaysScheduledPosts)
    wiredPosts({ data, error }) {
        if (data) {
            this.posts = data;
            this.error = undefined;
        } else if (error) {
            this.posts = [];
            this.error = error;
            console.error('Error loading posts:', error);
        }
    }

    get isEmpty() {
        return this.posts.length === 0 && !this.error;
    }
}
