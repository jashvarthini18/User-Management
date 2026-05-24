import { Request, Response } from 'express';

export const getRecords = (req: Request, res: Response) => {

    const records = [
        {
            id: 1,
            name: "Device Access",
            access: "Read"
        },
        {
            id: 2,
            name: "File Access",
            access: "Write"
        }
    ];

    setTimeout(() => {
        res.json(records);
    }, 3000);

};