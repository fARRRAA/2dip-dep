'use client'

import { useMutation } from '@tanstack/react-query'
import { Heart, Share2 } from 'lucide-react'
import { startTransition, useEffect, useState } from 'react'

import { useProfile } from '@/hooks/useProfile'

import { transformCount } from '@/utils/transform-count'

import { SaveToPlaylist } from './SaveToPlaylist'
import { userService } from '@/services/studio/user.service'
import { ReportButton } from '@/components/ui/report-button/ReportButton'
import { ReportType } from '@/types/report.types'
import type { ISingleVideoResponse } from '@/types/video.types'

export function VideoActions({ video }: { video: ISingleVideoResponse }) {
    const { profile, refetch } = useProfile()

    const isLiked = profile?.likes.some(like => like.videoId === video.id) || false
    const isOwnVideo = profile?.channel?.id === video.channel.id

    const [isLikedLocal, setIsLikedLocal] = useState(isLiked)

    const [optimisticLike, setOptimisticLike] = useState<number>(video.likes.length)

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: video.title,
                    text: `Посмотрите это видео: ${video.title}`,
                    url: window.location.href
                })
            } catch (error) {
                // Пользователь отменил шаринг
            }
        } else {
            // Fallback для браузеров без поддержки Web Share API
            navigator.clipboard.writeText(window.location.href)
        }
    }

    useEffect(() => {
        setIsLikedLocal(isLiked)
    }, [isLiked])

    const { mutate } = useMutation({
        mutationKey: ['like', video.id],
        mutationFn: () => userService.toggleLike(video.id),
        onMutate() {
            startTransition(() => {
                const newIsLiked = !isLikedLocal
                setIsLikedLocal(newIsLiked)
                setOptimisticLike(prevLikeCount => {
                    if (newIsLiked) return prevLikeCount + 1
                    return prevLikeCount - 1
                })
            })
        },
        onError() {
            startTransition(() => {
                const revertedIsLiked = !isLikedLocal
                setIsLikedLocal(revertedIsLiked)
                setOptimisticLike(prevLikeCount => {
                    if (revertedIsLiked) return prevLikeCount + 1
                    return prevLikeCount - 1
                })
            })
        },
        onSuccess() {
            refetch()
        }
    })

    return (
        <div className='flex flex-wrap items-center gap-3 sm:gap-4 lg:gap-7'>
            <SaveToPlaylist video={video} />
            {!isOwnVideo && (
                <button
                    className='text-[var(--primary)] flex items-center gap-1 sm:gap-1.5 transition-opacity opacity-80 hover:opacity-100'
                    onClick={() => mutate()}
                >
                    <Heart
                        size={18}
                        fill={isLikedLocal ? 'var(--primary)' : 'transparent'}
                        className='sm:w-5 sm:h-5'
                    />
                    <span className='text-sm sm:text-base'>{transformCount(optimisticLike)}</span>
                </button>
            )}
            <button
                onClick={handleShare}
                className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 transition-opacity opacity-80 hover:opacity-100 rounded-lg"
                title="Поделиться"
            >
                <Share2 size={16} className='sm:w-4 sm:h-4' />
                <span className="text-sm sm:text-base">Поделиться</span>
            </button>
            {!isOwnVideo && (
                <ReportButton
                    type={ReportType.VIDEO}
                    reportedId={video.id}
                    reportedTitle={video.title}
                />
            )}
        </div>
    )
}