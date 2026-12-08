import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { listModels } from './models'

const CATALOG_BODY = {
  models: [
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
  ],
}

describe('models API', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('listModels parses catalog from GET /models', async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(JSON.stringify(CATALOG_BODY), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    )

    const models = await listModels()

    expect(vi.mocked(fetch).mock.calls[0][0]).toBe('/api/models')
    expect(models).toHaveLength(3)
    expect(models[0]).toEqual(CATALOG_BODY.models[0])
    expect(models[1].id).toBe('yolo-fusion-mobilevit')
    expect(models[2].label).toBe('YOLO G5 v2 + ConvNeXt/MobileViT')
  })
})
