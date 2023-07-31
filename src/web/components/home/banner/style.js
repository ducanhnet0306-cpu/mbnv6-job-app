import { device, size } from '@/styles/break-points'
import { css, styled } from 'styled-components'
import BackgroundImageStatic from '../../common/background-image'
import { createRef, useEffect, useState } from 'react'
import { LineHR } from 'components/layout/header/header-top/header-search/search-detail/style'

const data = [
  {
    id: 1,
    name: 'Hồ Chí Minh',
    value: 1,
    districts: [
      { id: 11, name: 'Quận 1' },
      { id: 12, name: 'Quận 2' },
      { id: 13, name: 'Quận 3' },
      { id: 14, name: 'Quận 4' },
      { id: 15, name: 'Quận 5' },
    ],
  },
  {
    id: 2,
    name: 'Hồ Chí Minh 2',
    value: 2,
    districts: [
      { id: 21, name: 'Quận 21' },
      { id: 22, name: 'Quận 22' },
      { id: 23, name: 'Quận 23' },
      { id: 24, name: 'Quận 24' },
      { id: 25, name: 'Quận 25' },
    ],
  },
  { id: 3, name: 'Hồ Chí Minh 3', value: 3 },
  { id: 4, name: 'Hồ Chí Minh 4', value: 4 },
  { id: 5, name: 'Hồ Chí Minh 5', value: 5 },
  { id: 6, name: 'Hồ Chí Minh 6', value: 6 },
]

export const BannerWrapper = styled.div`
  display: flex;
  height: 320px;
  background-image: url(${(props) => props.cover});

  @media (max-width: ${size.lg}px) {
    height: 295px;
    background-image: url(${(props) => props.coverMobile});
  }
`

export const BannerContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: auto;
  padding: 8px;
  border-radius: 8px;
  background-color: rgba(1, 2, 3, 0.4);
`

export const FilterWrapper = styled.div`
  display: flex;
  gap: 8px;

  ${device.down.lg`
    display: none;
  `}
`

export const SlideWrapper = styled.div`
  height: 250px;

  .slick-list {
    border-radius: 16px;
    overflow: hidden;
  }

  ${device.down.lg`
    .only-pc {
      display: none;
    }
  `}
`

export const BannerItem = styled.div`
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`
export const InputWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 5px 16px;
  width: 340px;
  height: 48px;
  border: solid 1px #000000;
  border-radius: 8px;
  background-color: #ffffff;
  position: relative;

  ${device.down.lg`
    height: 40px;
    width: 320px;
  `}
`

export const Input = styled.input.attrs((props) => ({
  type: 'text',
  placeholder: props.placeholder,
}))`
  width: 100%;
  font-size: 16px;
  ${(props) => props.pointer && 'cursor: pointer'}
`

export const SearchButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 16px;
  color: #fff;
  background-color: #084ab9;
  border-radius: 8px;

  font-weight: 700;
  font-size: 15px;
  line-height: 22.5px;
`

export const DropdownSearch = styled.div`
  width: 100%;
  background-color: white;
  top: 50px;
  left: 0;
  position: absolute;
  padding: 5px 16px;
  border-radius: 8px;
  border: 1px solid;
  z-index: 100;
`

const DropdownLocation = styled.div`
  width: 100%;
  position: absolute;
  background-color: white;
  top: 56px;
  left: 0;
  border-radius: 8px;
  border: 1px solid;
  padding: 16px 8px 16px 0px;
  z-index: 100;

  ${device.down.lg`
    top: 46px;
  `}
`

const TitleDropdownLocation = styled.h2`
  font-weight: 600;
`

const LocationItems = styled.div`
  width: 100%;
  max-height: 435px;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  scrollbar-width: thin;
  gap: 6px;
  padding-right: 8px;

  ::-webkit-scrollbar {
    width: 5px;
  }

  ::-webkit-scrollbar-track {
    background: #dadcdf;
    border-left: 2px solid white;
    border-right: 2px solid white;
  }

  ::-webkit-scrollbar-thumb {
    background: #b1b3b5;
    border-radius: 8px;
    background-clip: padding-box;
  }
`

const LocationItem = styled.div`
  width: 100%;
  border-bottom: 1px solid #dddde3;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  cursor: pointer;
  transition: all 0.25s linear;

  :hover {
    color: #5cb3ff;
  }

  ${({ active }) =>
    active
      ? css`
          color: #5cb3ff;
        `
      : css`
          color: black;
        `}
`

const DistrictsItem = styled.div`
  display: flex;
  flex-direction: column;
  padding: 12px 16px;
  cursor: pointer;
  transition: all 0.25s linear;

  :hover {
    color: #5cb3ff;
  }
`

const Title = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0px 12px 16px;
`

const IconBack = styled.div`
  width: 20px;
  height: 20px;
  background-color: white;
  text-align: center;
  transition: all 0.2s;

  ${(props) =>
    props.pointer &&
    css`
      cursor: pointer;
    `}
`

export const Location = (props) => {
  const { value, setValue } = props

  const [checkDropdown, setCheckDropdown] = useState(false)
  const [valueLocation, setValueLocation] = useState(data[0].name)
  const [expand, setExpand] = useState(null)
  const [active, setActive] = useState(0)

  const ref = createRef(null)

  //** Effect */
  useEffect(() => {
    if (value?.city) {
      setValueLocation(value?.city)
    } else if (value?.district) {
      setValueLocation(value?.district)
    }
  }, [value])

  useEffect(() => {
    if (checkDropdown) {
      ref.current.focus()
    }
  }, [checkDropdown])

  /** Function */
  const handleFocus = () => {
    setCheckDropdown(true)
  }

  const handleClickDistrict = (district) => {
    setValue({ ...value, location: { district: district.name } })
    setCheckDropdown(false)
  }

  const handleExpand = (city, v) => {
    setValue({ ...value, location: { city: city.name } })

    if (expand === v) {
      setExpand(null)
      setActive(null)
    } else {
      setExpand(v)
      setActive(v)
    }
  }

  const handleBlur = () => {
    setCheckDropdown(false)
  }

  const handleBack = () => {
    setExpand(null)
    setActive(0)
  }

  return (
    <InputWrapper>
      <BackgroundImageStatic
        className='search-icon'
        widthSize='24px'
        heightSize='24px'
        position='-18px -69px'
      />

      <Input
        pointer={true}
        onFocus={handleFocus}
        value={valueLocation}
        readOnly
      />

      <BackgroundImageStatic
        className='search-icon'
        widthSize='24px'
        heightSize='24px'
        position='-18px -17px'
      />

      {checkDropdown && (
        <>
          <DropdownLocation
            tabIndex={1}
            ref={ref}
            onFocus={() => {}}
            onBlur={handleBlur}
          >
            <Title>
              {expand !== null ? (
                <IconBack pointer={true} onClick={handleBack}>
                  <BackgroundImageStatic
                    className='search-icon'
                    widthSize='24px'
                    heightSize='24px'
                    position='-69px -17px'
                  />
                </IconBack>
              ) : (
                <IconBack></IconBack>
              )}

              <TitleDropdownLocation>Chọn khu vực</TitleDropdownLocation>
              <div></div>
            </Title>

            <LocationItems>
              {data.map((item, index) => (
                <>
                  <LocationItem
                    key={item.id}
                    onClick={() => handleExpand(item, index)}
                    active={active == index ? true : false}
                  >
                    <div>{item.name}</div>
                    <div>
                      {active == index ? (
                        <BackgroundImageStatic
                          className='search-icon'
                          widthSize='24px'
                          heightSize='24px'
                          position='-467px -17px'
                        />
                      ) : (
                        <BackgroundImageStatic
                          className='search-icon'
                          widthSize='24px'
                          heightSize='24px'
                          position='-48px -17px'
                        />
                      )}
                    </div>
                  </LocationItem>

                  {expand === index && (
                    <>
                      {item.districts &&
                        item.districts.map((district) => (
                          <>
                            <DistrictsItem
                              key={district.id}
                              onClick={() => handleClickDistrict(district)}
                            >
                              {district.name}
                            </DistrictsItem>
                            <LineHR />
                          </>
                        ))}
                    </>
                  )}
                </>
              ))}
            </LocationItems>
          </DropdownLocation>
        </>
      )}
    </InputWrapper>
  )
}
