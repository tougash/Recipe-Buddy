import React, { useState } from 'react';
import '../styling/view_recipe_screen_style.css';

function InstructionsList({instructions}) {
    const instructionList = instructions.map(step => <li key={step.id}>{step.step}</li>);

    return (
        <>
        <div id="instructions">
            <h3 className="view_sec_title">Instructions</h3>
            <ol className="view-list">
            {instructionList}
            </ol>
        </div>
        </>
    );
}

export default InstructionsList;