import { ultraReplaceChildren } from 'ultra-light-js'
import type { RecapStageProps } from '../../types/components'
import styles from './jsa-recap.module.css'
import { JsaRecapScene } from './scene'

export function RecapStage({
    step,
    subscribeStep,
    onAdvance,
}: RecapStageProps) {
    const paintStage = ($stage: HTMLElement) => {
        ultraReplaceChildren($stage, <JsaRecapScene step={step} />)
    }

    return (
        <div
            className={styles.stage}
            onClick={onAdvance}
            trigger={[{ subscriber: subscribeStep, triggerFunction: paintStage }]}
            onMount={[paintStage]}
        />
    )
}
