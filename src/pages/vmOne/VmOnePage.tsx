import {ProductStory} from "../../products/ProductStory"
import React from "react"
import vmOneIcon from "../../assets/img/projects/vm-one-icon.png"
import {VM_ONE} from "../../content/vmOne"
import {ProductActions, ProductLinks, ProductPage} from "../product/ProductPage"
import {DeveloperNotes} from "../product/DeveloperNotes"

const product = {
    ...VM_ONE,
    icon: vmOneIcon,
    platform: "iPhone and iPad",
}

const VmOnePage: React.FC = () => (
    <ProductPage product={product}>
        <ProductStory kind="vm-one" locale="en-us" actions={<ProductActions product={product}/>}/>
        <DeveloperNotes project="vm-one"/>
        <ProductLinks product={product} title="VM One support and policies"/>
    </ProductPage>
)

export default VmOnePage
