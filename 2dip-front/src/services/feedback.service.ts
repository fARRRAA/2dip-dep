import { instance } from '@/api/axios'

interface IFeedbackDto {
	name: string
	email: string
	message: string
}

class FeedbackService {
	private _FEEDBACK = '/feedback'

	sendFeedback(data: IFeedbackDto) {
		return instance.post(this._FEEDBACK, data)
	}
}

export const feedbackService = new FeedbackService()



