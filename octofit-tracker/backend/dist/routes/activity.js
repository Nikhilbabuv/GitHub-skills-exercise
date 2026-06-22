import { Router } from 'express';
import Activity from '../models/activity';
export const activityRouter = Router();
activityRouter.get('/', async (_req, res) => {
    const activities = await Activity.find();
    res.json(activities);
});
activityRouter.post('/', async (req, res) => {
    const activity = new Activity(req.body);
    await activity.save();
    res.status(201).json(activity);
});
