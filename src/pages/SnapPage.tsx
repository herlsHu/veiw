import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Camera, Eye, Shuffle, Users, Sparkles } from 'lucide-react'

type SnapMode = 'funny' | 'polaroid' | 'dual'

const SnapPage = () => {
  const navigate = useNavigate()
  const [currentMode, setCurrentMode] = useState<SnapMode>('funny')
  const [isCountdown, setIsCountdown] = useState(false)
  const [countdown, setCountdown] = useState(3)
  const [isDeveloping, setIsDeveloping] = useState(false)
  const [developProgress, setDevelopProgress] = useState(0)

  const modes = [
    {
      id: 'funny' as SnapMode,
      name: '趣评',
      icon: Eye,
      description: '娃来趣评',
      buttonText: '咔嚓吐槽'
    },
    {
      id: 'polaroid' as SnapMode,
      name: '拍立得',
      icon: Shuffle,
      description: '随机惊喜',
      buttonText: '拍立得启动'
    },
    {
      id: 'dual' as SnapMode,
      name: '互拍自拍',
      icon: Users,
      description: '双视角拼图',
      buttonText: '同步拍摄'
    }
  ]

  useEffect(() => {
    if (isDeveloping) {
      const interval = setInterval(() => {
        setDevelopProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval)
            setIsDeveloping(false)
            navigate('/polaroid-result')
            return 100
          }
          return prev + 2
        })
      }, 100)
      return () => clearInterval(interval)
    }
  }, [isDeveloping, navigate])

  const handleSnap = () => {
    if (currentMode === 'dual') {
      setIsCountdown(true)
      let count = 3
      setCountdown(count)
      
      const timer = setInterval(() => {
        count--
        setCountdown(count)
        if (count <= 0) {
          clearInterval(timer)
          setIsCountdown(false)
          navigate('/dual-view-result')
        }
      }, 1000)
    } else if (currentMode === 'polaroid') {
      setIsCountdown(true)
      setTimeout(() => {
        setIsCountdown(false)
        setIsDeveloping(true)
        setDevelopProgress(0)
      }, 1000)
    } else {
      setIsCountdown(true)
      setTimeout(() => {
        setIsCountdown(false)
        navigate('/funny-result')
      }, 1000)
    }
  }

  return (
    <div className="min-h-screen bg-black">
      <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/50 to-transparent">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button onClick={() => navigate(-1)} className="p-2 rounded-full bg-black/20 backdrop-blur-sm hover:bg-black/30">
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <h1 className="text-lg font-semibold text-white">即时拍摄</h1>
            <div className="w-10"></div>
          </div>
        </div>
      </div>

      <div className="relative h-screen">
        <div className={`absolute inset-0 flex items-center justify-center ${
          currentMode === 'polaroid' ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-400 to-purple-500'
        }`}>
          {currentMode === 'polaroid' ? (
            <div className="text-center text-white">
              <div className="w-32 h-32 border-2 border-white/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera className="w-16 h-16 opacity-50" />
              </div>
              <p className="text-lg font-medium">拍立得模式</p>
              <p className="text-sm opacity-80">关闭取景预览</p>
            </div>
          ) : (
            <div className="text-center text-white">
              <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium">取景预览</p>
              <p className="text-sm opacity-80">将娃包对准目标</p>
            </div>
          )}
        </div>

        {isCountdown && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-20">
            <div className="text-center text-white">
              <div className="text-8xl font-bold mb-4 animate-bounce">
                {countdown}
              </div>
              <p className="text-lg">准备拍摄...</p>
            </div>
          </div>
        )}

        {isDeveloping && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-20">
            <div className="text-center text-white max-w-sm mx-auto">
              <div className="mb-6">
                <div className="w-24 h-24 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-lg font-medium mb-2">显影中...</p>
                <p className="text-sm opacity-80">娃正在处理照片</p>
              </div>
              
              <div className="space-y-3">
                <div className="w-full bg-white/20 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-white to-blue-200 h-3 rounded-full transition-all duration-100 ease-out shadow-sm"
                    style={{ width: `${developProgress}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-sm opacity-80">
                  <span>显影进度</span>
                  <span>{developProgress}%</span>
                </div>
              </div>

              <div className="mt-6 space-y-2">
                <div className="flex items-center space-x-2 text-xs opacity-80">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>正在添加拍立得边框</span>
                </div>
                <div className="flex items-center space-x-2 text-xs opacity-80">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  <span>应用胶片滤镜效果</span>
                </div>
                <div className="flex items-center space-x-2 text-xs opacity-80">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                  <span>生成娃的评论...</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
          <div className="flex justify-center mb-6">
            <button
              onClick={handleSnap}
              disabled={isCountdown || isDeveloping}
              className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl hover:scale-105 transition-transform disabled:opacity-50"
            >
              <Camera className="w-8 h-8 text-gray-800" />
            </button>
          </div>

          <div className="flex justify-center space-x-4 mb-4">
            {modes.map((mode) => {
              const Icon = mode.icon
              return (
                <button
                  key={mode.id}
                  onClick={() => setCurrentMode(mode.id)}
                  disabled={isCountdown || isDeveloping}
                  className={`flex flex-col items-center space-y-2 p-3 rounded-xl transition-colors ${
                    currentMode === mode.id
                      ? 'bg-white/20 text-white'
                      : 'bg-black/20 text-white/70 hover:text-white hover:bg-black/30'
                  } disabled:opacity-50`}
                >
                  <Icon className="w-6 h-6" />
                  <div className="text-center">
                    <div className="text-sm font-medium">{mode.name}</div>
                    <div className="text-xs opacity-80">{mode.description}</div>
                  </div>
                </button>
              )
            })}
          </div>

          <div className="text-center text-white/90">
            <p className="text-sm font-medium">
              {modes.find(m => m.id === currentMode)?.buttonText}
            </p>
          </div>
        </div>

        {currentMode === 'dual' && !isCountdown && !isDeveloping && (
          <div className="absolute top-1/2 left-4 right-4 transform -translate-y-1/2">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 text-center">
              <p className="text-gray-900 font-medium mb-1">
                让娃看向你，效果更好哦 😉
              </p>
              <p className="text-sm text-gray-600">
                点击拍摄后，手机与娃包将同步拍摄
              </p>
            </div>
          </div>
        )}

        {currentMode === 'polaroid' && !isCountdown && !isDeveloping && (
          <div className="absolute top-1/2 left-4 right-4 transform -translate-y-1/2">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 text-center">
              <p className="text-gray-900 font-medium mb-1">
                <Sparkles className="w-4 h-4 inline mr-1" />
                拍立得盲拍
              </p>
              <p className="text-sm text-gray-600">
                关闭取景预览，5秒显影后获得惊喜效果
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default SnapPage 