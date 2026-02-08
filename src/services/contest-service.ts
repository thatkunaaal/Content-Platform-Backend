import type {CreateContestInput} from "../types.js";
import {createContest} from "../repository/contest-repository.js";

async function createContestService(data:CreateContestInput ){
    try {
        const contest = await createContest(data);

        return contest;

    } catch (error) {
        throw error;
    }
}

export {
    createContestService
}