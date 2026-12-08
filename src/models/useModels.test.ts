import { renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiError } from '../api/client'
import { useModels } from './useModels'

vi.mock('../api/models', () => ({
  listModels: vi.fn(),
}))

import { listModels } from '../api/models'

const CATALOG = [
  {
    id: 'yolo-fusion-v3',
    label: 'YOLO A + fusão ConvNeXt/EdgeNeXt (v3)',
    description: 'Detector YOLO A com fusão ConvNeXt/EdgeNeXt nos recortes.',
    is_default: false,
  },
  {
    id: 'yolo-fusion-mobilevit',
    label: 'YOLO A + fusão ConvNeXt/MobileViTv2',
    description:
      'Mesmo detector da v3, com classificador ConvNeXt + MobileViTv2 nos recortes.',
    is_default: false,
  },
  {
    id: 'yolo-g5v2-convnext-mobilevit',
    label: 'YOLO G5 v2 + ConvNeXt/MobileViT',
    description: 'G5 re-treinado com ensemble ConvNeXt/MobileViT nos recortes.',
    is_default: true,
  },
]

describe('useModels', () => {
  beforeEach(() => {
    vi.mocked(listModels).mockReset()
  })

  it('exposes catalog, defaultId, and labelFor for known ids', async () => {
    vi.mocked(listModels).mockResolvedValue(CATALOG)

    const { result } = renderHook(() => useModels())

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.models).toEqual(CATALOG)
    expect(result.current.defaultId).toBe('yolo-g5v2-convnext-mobilevit')
    expect(result.current.labelFor('yolo-fusion-mobilevit')).toBe(
      'YOLO A + fusão ConvNeXt/MobileViTv2',
    )
    expect(result.current.error).toBeNull()
  })

  it('labelFor returns raw id when id is not in the catalog', async () => {
    vi.mocked(listModels).mockResolvedValue(CATALOG)

    const { result } = renderHook(() => useModels())

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.labelFor('removed-model-id')).toBe('removed-model-id')
  })

  it('labelFor returns raw id when catalog failed to load', async () => {
    vi.mocked(listModels).mockRejectedValue(
      new ApiError('UNAUTHORIZED', 'Sessão expirada.', 401),
    )

    const { result } = renderHook(() => useModels())

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.models).toEqual([])
    expect(result.current.error?.code).toBe('UNAUTHORIZED')
    expect(result.current.labelFor('yolo-g5v2-convnext-mobilevit')).toBe(
      'yolo-g5v2-convnext-mobilevit',
    )
  })
})
