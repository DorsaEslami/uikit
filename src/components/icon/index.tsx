import * as React from 'react'
import { iconNameTypes } from '../../utils/types/icon-name-types'

export interface IconProps {
  iconName: iconNameTypes
  className?: string
  rotation?: 0 | 1 | 2 | 3 | 6 | 12 | 45 | 90 | 180
  size?: string | number
  id?: string
  onClick?: React.MouseEventHandler<HTMLElement> | undefined
}

export const Icon: React.FC<IconProps> = ({
  iconName,
  className = '',
  rotation = 0,
  size = '24',
  id = '',
  onClick,
  ...rest
}: IconProps) => {
  const iconStyle = {
    fontSize: size,
    transform: rotation ? `rotate(${rotation}deg)` : undefined,
  }

  return (
    <i
      id={id}
      style={iconStyle}
      className={`icon icon-${iconName} ${className}`}
      onClick={onClick}
      {...rest}
    ></i>
  )
}

export default Icon
