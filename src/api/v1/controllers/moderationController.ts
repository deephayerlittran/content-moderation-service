import { Request, Response } from "express";

/**
 * @openapi
 * /api/v1/moderation/post/{id}:
 *   get:
 *     tags:
 *       - Posts
 *     summary: Retrieve a post by ID
 *     description: Returns details of a specific post including its content and metadata
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The post ID
 *     responses:
 *       200:
 *         description: Post retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Post retrieved successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     content:
 *                       type: string
 *                     author:
 *                       type: string
 *                     isFlagged:
 *                       type: boolean
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 */
export const getPostById = (req: Request, res: Response): void => {
    res.status(200).json({
        message: "Post retrieved successfully",
        data: {
            id: req.params.id,
            content: "Sample post content here...",
            author: "Author ID or Name",
            isFlagged: false,
            createdAt: "2023-10-01T12:34:56Z",
            updatedAt: "2023-10-02T08:00:00Z",
        },
    });
};

/**
 * @openapi
 * /api/v1/moderation/user/{id}/profile:
 *   get:
 *     tags:
 *       - Users
 *     summary: Retrieve user profile by ID
 *     description: Returns user profile information including bio and statistics
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The user ID
 *     responses:
 *       200:
 *         description: User profile retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: User profile retrieved successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     username:
 *                       type: string
 *                     bio:
 *                       type: string
 *                     isFlagged:
 *                       type: boolean
 *                     joinedAt:
 *                       type: string
 *                       format: date-time
 *                     postsCount:
 *                       type: integer
 */
export const getUserProfile = (req: Request, res: Response): void => {
    res.status(200).json({
        message: "User profile retrieved successfully",
        data: {
            id: req.params.id,
            username: "sampleUser123",
            bio: "This is a sample bio for the user profile.",
            isFlagged: false,
            joinedAt: "2023-01-15T09:00:00Z",
            postsCount: 45,
        },
    });
};

/**
 * @openapi
 * /api/v1/moderation/content/flags/stats:
 *   get:
 *     tags:
 *       - Statistics
 *     summary: Retrieve statistics on flagged content
 *     description: Returns comprehensive statistics about flagged posts and users
 *     responses:
 *       200:
 *         description: Flagged content statistics retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Flagged content statistics
 *                 data:
 *                   type: object
 *                   properties:
 *                     totalFlaggedPosts:
 *                       type: integer
 *                     totalFlaggedUsers:
 *                       type: integer
 *                     mostCommonFlagReason:
 *                       type: string
 *                     flaggedContentByCategory:
 *                       type: object
 *                       properties:
 *                         spam:
 *                           type: integer
 *                         hateSpeech:
 *                           type: integer
 *                         inappropriateContent:
 *                           type: integer
 */
export const getFlaggedContentStats = (req: Request, res: Response): void => {
    res.status(200).json({
        message: "Flagged content statistics",
        data: {
            totalFlaggedPosts: 120,
            totalFlaggedUsers: 15,
            mostCommonFlagReason: "Spam",
            flaggedContentByCategory: {
                spam: 75,
                hateSpeech: 30,
                inappropriateContent: 15,
            },
        },
    });
};

/**
 * @openapi
 * /api/v1/moderation/post/{id}/moderate:
 *   post:
 *     tags:
 *       - Posts
 *     summary: Moderate a post by ID
 *     description: Applies moderation action to a specific post
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The post ID to moderate
 *     responses:
 *       200:
 *         description: Post moderated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Post moderated successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     status:
 *                       type: string
 *                     actionTaken:
 *                       type: string
 *                     moderatedAt:
 *                       type: string
 *                       format: date-time
 */
export const moderatePost = (req: Request, res: Response): void => {
    res.status(200).json({
        message: "Post moderated successfully",
        data: {
            id: req.params.id,
            status: "Moderated",
            actionTaken: "Content flagged and hidden",
            moderatedAt: new Date().toISOString(),
        },
    });
};

/**
 * @openapi
 * /api/v1/moderation/user/{id}/flag:
 *   post:
 *     tags:
 *       - Users
 *     summary: Flag a user by ID
 *     description: Flags a user for inappropriate behavior
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The user ID to flag
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               reason:
 *                 type: string
 *                 description: Reason for flagging the user
 *                 example: Inappropriate behavior
 *     responses:
 *       200:
 *         description: User flagged successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: User flagged successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     userId:
 *                       type: string
 *                     reason:
 *                       type: string
 *                     flaggedAt:
 *                       type: string
 *                       format: date-time
 */
export const flagUser = (req: Request, res: Response): void => {
    res.status(200).json({
        message: "User flagged successfully",
        data: {
            userId: req.params.id,
            reason: req.body.reason || "Spam",
            flaggedAt: new Date().toISOString(),
        },
    });
};