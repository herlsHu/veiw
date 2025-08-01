import { useState } from 'react'
import { X, Mic, MicOff, Car, Moon, Clock } from 'lucide-react'

interface TaskSettingModalProps {
  onClose: () => void
  onConfirm: (duration: number, instruction: string, preset?: string) => void
}

const TaskSettingModal = ({ onClose, onConfirm }: TaskSettingModalProps) => {
  const [duration, setDuration] = useState(30)
  const [instruction, setInstruction] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [selectedPreset, setSelectedPreset] = useState<string>('')

  const durationOptions = [
    { value: 5, label: '5分钟' },
    { value: 30, label: '30分钟' },
    { value: 120, label: '2小时' },
    { value: -1, label: '自定义' }
  ]

  const presets = [
    {
      id: 'travel',
      name: '旅途日记',
      icon: Car,
      description: '记录旅途中的精彩瞬间',
      instruction: '观察旅途中的风景和有趣的事情',
      duration: 120,
      color: 'bg-blue-500'
    },
    {
      id: 'sleep',
      name: '安睡守护',
      icon: Moon,
      description: '守护宝宝的安睡时光',
      instruction: '观察睡眠环境，记录安睡时刻',
      duration: 480,
      color: 'bg-purple-500'
    },
    {
      id: 'focus',
      name: '专注时间',
      icon: Clock,
      description: '记录专注学习和工作的时光',
      instruction: '观察学习和工作环境的变化',
      duration: 60,
      color: 'bg-green-500'
    }
  ]

  const handleStartRecording = () => {
    onConfirm(duration, instruction, selectedPreset)
  }

  const handlePresetSelect = (preset: any) => {
    setSelectedPreset(preset.id)
    setDuration(preset.duration)
    setInstruction(preset.instruction)
  }

  const toggleVoiceInput = () => {
    setIsListening(!isListening)
    if (!isListening) {
      setTimeout(() => {
        setInstruction('观察客厅里的活动')
        setIsListening(false)
      }, 2000)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-sm p-6 space-y-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">设置观察任务</h3>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* 特殊场景预设 */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">
            特殊场景预设：
          </label>
          <div className="space-y-3">
            {presets.map((preset) => {
              const Icon = preset.icon
              return (
                <button
                  key={preset.id}
                  onClick={() => handlePresetSelect(preset)}
                  className={`w-full p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                    selectedPreset === preset.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${preset.color}`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{preset.name}</h4>
                      <p className="text-sm text-gray-600 mt-1">{preset.description}</p>
                      {selectedPreset === preset.id && (
                        <div className="mt-2 p-2 bg-primary-100 rounded-lg">
                          <p className="text-xs text-primary-700">
                            <span className="font-medium">预设指令：</span>{preset.instruction}
                          </p>
                          <p className="text-xs text-primary-700 mt-1">
                            <span className="font-medium">时长：</span>{preset.duration}分钟
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* 自定义设置 */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">
            自定义设置：
          </label>
          
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              选择时长：
            </label>
            <div className="grid grid-cols-2 gap-3">
              {durationOptions.map((option) => (
                <button
                  key={option.value}
                  className={`py-3 px-4 rounded-xl border-2 transition-colors ${
                    duration === option.value
                      ? 'border-primary-500 bg-primary-50 text-primary-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setDuration(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {duration === -1 && (
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">
                自定义时长（分钟）：
              </label>
              <input
                type="number"
                min="1"
                max="480"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="输入分钟数"
                onChange={(e) => setDuration(Number(e.target.value))}
              />
            </div>
          )}

          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              简短指令：
            </label>
            <div className="relative">
              <textarea
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
                placeholder="可语音输入"
                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                rows={3}
              />
              <button
                onClick={toggleVoiceInput}
                className={`absolute right-3 top-3 p-2 rounded-full transition-colors ${
                  isListening
                    ? 'bg-red-100 text-red-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {isListening ? (
                  <MicOff className="w-4 h-4" />
                ) : (
                  <Mic className="w-4 h-4" />
                )}
              </button>
            </div>
            {isListening && (
              <div className="text-sm text-red-600 flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span>正在录音...</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex space-x-3 pt-4">
          <button onClick={onClose} className="flex-1 btn-secondary">
            取消
          </button>
          <button
            onClick={handleStartRecording}
            className="flex-1 btn-primary"
            disabled={duration <= 0}
          >
            开始记录
          </button>
        </div>
      </div>
    </div>
  )
}

export default TaskSettingModal 