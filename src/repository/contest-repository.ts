import { prisma } from "../prisma.js";
import type { CreateContestInput } from "../types.js";


async function createContest(data:CreateContestInput) {
    
    const contest = await prisma.contests.create({
        data: data
    })

    return contest;

}

export {
    createContest
}