import { type Control, Controller } from 'react-hook-form'

import { UploadField } from '@/ui/upload-field/UploadField'

import type { ISettingsData } from './settings.types'

interface Props {
	control: Control<ISettingsData>
}

export function SettingsMediaFieldsMobile({ control }: Props) {
	return (
		<>
			<div>
				<Controller
					control={control}
					name='channel.avatarUrl'
					render={({ field: { onChange, value }, fieldState: { error } }) => (
						<UploadField
							label='Аватар:'
							onChange={onChange}
							value={value}
							error={error}
							folder='avatars'
						/>
					)}
				/>
			</div>

			<div>
				<Controller
					control={control}
					name='channel.bannerUrl'
					render={({ field: { onChange, value }, fieldState: { error } }) => (
						<UploadField
							label='Баннер канала:'
							onChange={onChange}
							value={value}
							error={error}
							folder='banners'
							sizePreview={[446, 250]}
							overlay='/images/overlay.png'
						/>
					)}
				/>
			</div>
		</>
	)
}








